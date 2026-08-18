import {
  createPayment,
  getPaymentByBookingId,
  getPaymentById,
  markPaymentPaid,
  markPaymentFailed,
  getPayments
} from "./payment.repository";
import prisma from "../prisma/client";
import stripe from "./stripe.service";
import Stripe from "stripe";
import {
 refundStripePayment
} from "./stripe.refund";
import {
 refundPayPalPayment
} from "./paypal.refund";
import { sendPaymentSuccessfulNotification } from "../notifications/notification.service";
import {
  sendPaymentRefundedNotification
} from "../notifications/notification.service";


export async function createStripeCheckoutSessionService(
  bookingId: string,
  tipAmount: number = 0
) {

  const booking =
    await prisma.booking.findUnique({

      where: {
        id: bookingId
      }

    });


  if (!booking) {

    throw new Error(
      "Booking not found"
    );

  }


  if (
    booking.bookingStatus !== "APPROVED"
  ) {

    throw new Error(
      "Booking must be approved before payment"
    );

  }


  if (
    booking.paymentOption !== "CARD"
  ) {

    throw new Error(
      "This booking is not using card payment."
    );

  }


  if (
    booking.paymentStatus === "PAID"
  ) {

    throw new Error(
      "This booking has already been paid."
    );

  }


  // Dispatcher approved fare check
  if (
    booking.approvedFare === null
  ) {

    throw new Error(
      "Booking fare has not been approved yet."
    );

  }


  // --------------------------------------------------
  // Validate tip amount
  // --------------------------------------------------

  if (
    !Number.isFinite(tipAmount) ||
    tipAmount < 0
  ) {

    throw new Error(
      "Invalid tip amount."
    );

  }


  // Round tip to two decimal places
  tipAmount =
    Math.round(tipAmount * 100) / 100;


  // Optional maximum tip protection
  // Prevents accidental or malicious huge tips.
  const maximumTip =
    Number(booking.approvedFare) * 2;


  if (
    tipAmount > maximumTip
  ) {

    throw new Error(
      "Tip amount exceeds the allowed maximum."
    );

  }


  // --------------------------------------------------
  // Convert amounts to Stripe cents
  // --------------------------------------------------

  const approvedFare =
    Number(booking.approvedFare);


  const fareInCents =
    Math.round(
      approvedFare * 100
    );


  const tipInCents =
    Math.round(
      tipAmount * 100
    );


  // --------------------------------------------------
  // Find or create payment record
  // --------------------------------------------------

  const existingPayment =
    await prisma.payment.findUnique({

      where: {
        bookingId
      }

    });


  if (!existingPayment) {

    await prisma.payment.create({

      data: {

        bookingId,

        provider: "STRIPE",

        // Final amount will be updated after
        // Stripe successfully processes payment.
        amount:
          approvedFare + tipAmount,

        tipAmount,

        currency: "CAD",

        status: "PENDING"

      }

    });

  } else if (
    existingPayment.status === "PENDING"
  ) {

    // Update the pending payment with the
    // customer's currently selected tip.
    await prisma.payment.update({

      where: {
        bookingId
      },

      data: {

        amount:
          approvedFare + tipAmount,

        tipAmount

      }

    });

  }


  // --------------------------------------------------
  // Create Stripe Checkout Session
  // --------------------------------------------------

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [

    {

      price_data: {

        currency: "cad",

        product_data: {

        name:
          `NovaRide Ride Fare - ${booking.bookingReference}`,

          description:
            `${booking.pickupAddress} → ${booking.destinationAddress}`

        },

        unit_amount:
          fareInCents

      },

      quantity: 1

    }

  ];


  // Only add the tip line item when the customer
  // actually selected a tip.
  if (
    tipInCents > 0
  ) {

    lineItems.push({

      price_data: {

        currency: "cad",

        product_data: {

          name:
            "Driver Tip"

        },

        unit_amount:
          tipInCents

      },

      quantity: 1

    });

  }


  const session =
    await stripe.checkout.sessions.create({

      payment_method_types: [
        "card"
      ],


      line_items:
        lineItems,


      mode: "payment",


      success_url:
        `${process.env.FRONTEND_URL}/PaymentSuccessStripe`,


      cancel_url:
        `${process.env.FRONTEND_URL}/payment-cancel`,


      metadata: {

        bookingId:
          booking.id,

        bookingReference:
          booking.bookingReference,

        tipAmount:
          tipAmount.toFixed(2)

      }

    });


  return {

    sessionId:
      session.id,

    paymentUrl:
      session.url

  };

}


export async function handlePayPalPaymentSucceeded(
  order: any,
  bookingId: string
) {

  if (!bookingId) {

    throw new Error(
      "Booking ID missing from PayPal order"
    );

  }



  const result =
    await prisma.$transaction(async (tx) => {


      const payment =
        await tx.payment.findUnique({

          where: {
            bookingId
          },

          include: {

            booking: true

          }

        });



      if (!payment) {

        throw new Error(
          "Payment record not found for booking"
        );

      }



      // Prevent duplicate PayPal payment updates
      if (payment.status === "PAID") {

        return payment;

      }



      const capture =
        order
          ?.purchase_units?.[0]
          ?.payments
          ?.captures?.[0];



      const gatewayFee =
        capture
          ?.seller_receivable_breakdown
          ?.paypal_fee
          ?.value
          ? Number(
              capture
                .seller_receivable_breakdown
                .paypal_fee
                .value
            )
          : null;



      const netAmount =
        capture
          ?.seller_receivable_breakdown
          ?.net_amount
          ?.value
          ? Number(
              capture
                .seller_receivable_breakdown
                .net_amount
                .value
            )
          : null;



      const updatedPayment =
        await tx.payment.update({

          where: {
            bookingId
          },


          data: {

            status: "PAID",

            transactionId:
              capture?.id,


            gatewayFee,

            netAmount,


            paidAt:
              new Date()

          },


          include: {

            booking:true

          }

        });



      await tx.booking.update({

        where: {

          id: bookingId

        },


        data: {

          paymentStatus:
            "PAID"

        }

      });



      return updatedPayment;


    });




  // Send email after database transaction completes
  try {

    await sendPaymentSuccessfulNotification(
      result.booking,
      result
    );


  } catch(error){

    console.error(
      "PayPal payment email failed:",
      error
    );

  }



  return result;

}


export async function refundPaymentService(
  bookingId: string
){

  const payment =
    await prisma.payment.findUnique({

      where:{
        bookingId
      },

      include:{
        booking:true
      }

    });



  if(!payment){

    throw new Error(
      "Payment not found"
    );

  }




  if(payment.status === "REFUNDED"){

    throw new Error(
      "Payment has already been refunded"
    );

  }




  if(payment.status !== "PAID"){

    throw new Error(
      "Only paid payments can be refunded"
    );

  }




  if(!payment.transactionId){

    throw new Error(
      "Payment transaction ID is missing"
    );

  }




  let refund;



  try {



    switch(payment.provider){


      case "STRIPE":


        refund =
          await refundStripePayment(
            payment.transactionId
          );


        break;



      case "PAYPAL":


        refund =
          await refundPayPalPayment(
            payment.transactionId,
            Number(payment.amount)
          );


        break;



      default:


        throw new Error(
          "Unsupported payment provider"
        );


    }



  } catch(error:any){


    console.error(
      "Refund provider error:",
      error
    );


    throw new Error(
      error.message ||
      "Refund provider failed"
    );


  }





  if(!refund){


    throw new Error(
      "Refund failed"
    );


  }






  const updatedPayment =

    await prisma.$transaction(
      async(tx)=>{



        const paymentUpdate =

          await tx.payment.update({

            where:{
              bookingId
            },


            data:{


              status:
                "REFUNDED",



              refundedAt:
                new Date(),



              refundTransactionId:
                refund.id


            },


            include:{
              booking:true
            }

          });





        await tx.booking.update({

          where:{
            id:bookingId
          },


          data:{


            paymentStatus:
              "REFUNDED",



            bookingStatus:
              "CANCELLED",



            cancelledAt:
              new Date()


          }


        });




        return paymentUpdate;


      }
    );







  try {


    await sendPaymentRefundedNotification(

      updatedPayment.booking,

      updatedPayment

    );



  } catch(error){


    console.error(
      "Refund email failed:",
      error
    );


  }

  return {

    refund,

    payment:
      updatedPayment

  };


}


export async function getRefundedPaymentsService(){

return prisma.payment.findMany({

where:{
 status:"REFUNDED"
},


include:{


booking:{


include:{


driver:{

include:{
 user:true
}

},


vehicle:true


}


}


},


orderBy:{


refundedAt:"desc"


}


});


}

export async function markCashPaymentPaidService(
  bookingId:string
){

  const result =
    await prisma.$transaction(async(tx)=>{


      const payment =
        await tx.payment.findUnique({

          where:{
            bookingId
          },

          include:{
            booking:true
          }

        });



      if(!payment){

        throw new Error(
          "Payment not found"
        );

      }



      // Prevent duplicate cash completion
      if(payment.status === "PAID"){

        return payment;

      }



      const updatedPayment =
        await tx.payment.update({

          where:{
            bookingId
          },

          data:{

            status:"PAID",

            paidAt:
              new Date()

          },

          include:{
            booking:true
          }

        });



      await tx.booking.update({

        where:{
          id:bookingId
        },

        data:{

          paymentStatus:
            "PAID"

        }

      });



      return updatedPayment;


    });



  try {

    await sendPaymentSuccessfulNotification(
      result.booking,
      result
    );


  } catch(error){

    console.error(
      "Payment email failed:",
      error
    );

  }



  return result;

}


export async function createPaymentService(
  bookingId: string,
  provider: "STRIPE" | "PAYPAL" | "CASH"
) {

  const booking =
    await prisma.booking.findUnique({

      where: {
        id: bookingId
      }

    });



  if (!booking) {

    throw new Error(
      "Booking not found"
    );

  }



  if (!booking.estimatedFare) {

    throw new Error(
      "Booking fare has not been set yet"
    );

  }



  const existingPayment =
    await getPaymentByBookingId(
      bookingId
    );



  if (existingPayment) {

    throw new Error(
      "Payment already exists for this booking"
    );

  }



  return createPayment({

    bookingId,

    provider,

    amount:
      booking.estimatedFare

  });

}



export async function getPaymentService(
  id: string
) {

  const payment =
    await getPaymentById(id);


  if (!payment) {
    throw new Error(
      "Payment not found"
    );
  }


  return payment;

}



export async function getBookingPaymentService(
  bookingId: string
) {

  const payment =
    await getPaymentByBookingId(
      bookingId
    );


  if (!payment) {
    throw new Error(
      "Payment not found"
    );
  }


  return payment;

}



export async function payPaymentService(
  paymentId: string,
  transactionId?: string
) {

  const payment =
    await getPaymentById(
      paymentId
    );


  if (!payment) {
    throw new Error(
      "Payment not found"
    );
  }


  if (payment.status === "PAID") {

    throw new Error(
      "Payment already completed"
    );

  }


  return markPaymentPaid(
    paymentId,
    transactionId
  );

}



export async function failPaymentService(
  paymentId: string,
  reason?: string
) {

  const payment =
    await getPaymentById(
      paymentId
    );


  if (!payment) {

    throw new Error(
      "Payment not found"
    );

  }


  return markPaymentFailed(
    paymentId,
    reason
  );

}



export async function getPaymentsService() {

  return getPayments();

}

export async function getCheckoutPaymentInfoService(
  bookingId: string
) {

  const booking =
    await prisma.booking.findUnique({

      where: {
        id: bookingId
      },

      select: {
        id: true,
        bookingReference: true,
        customerName: true,
        pickupAddress: true,
        destinationAddress: true,
        approvedFare: true,
        bookingStatus: true,
        paymentOption: true,
        paymentStatus: true
      }

    });


  if (!booking) {

    throw new Error(
      "Booking not found"
    );

  }


  if (
    booking.bookingStatus !== "APPROVED"
  ) {

    throw new Error(
      "This booking is not approved for payment."
    );

  }


  if (
    booking.approvedFare === null
  ) {

    throw new Error(
      "Approved fare is not available."
    );

  }


  if (
    booking.paymentStatus === "PAID"
  ) {

    throw new Error(
      "This booking has already been paid."
    );

  }


  if (
    booking.paymentOption !== "CARD"
  ) {

    throw new Error(
      "This booking is not using card payment."
    );

  }


  return {

    bookingId:
      booking.id,

    bookingReference:
      booking.bookingReference,

    customerName:
      booking.customerName,

    pickupAddress:
      booking.pickupAddress,

    destinationAddress:
      booking.destinationAddress,

    approvedFare:
      Number(booking.approvedFare)

  };

}

export async function handleStripePaymentSucceeded(
  session: Stripe.Checkout.Session
) {

  const bookingId =
    session.metadata?.bookingId;


  if (!bookingId) {

    throw new Error(
      "Booking ID missing from metadata"
    );

  }


  const paymentIntentId =
    session.payment_intent as string;


  if (!paymentIntentId) {

    throw new Error(
      "Stripe PaymentIntent ID missing from session"
    );

  }


  // --------------------------------------------------
  // Get the actual amount charged by Stripe
  // --------------------------------------------------

  const totalAmount =
    session.amount_total !== null &&
    session.amount_total !== undefined
      ? session.amount_total / 100
      : null;


  if (totalAmount === null) {

    throw new Error(
      "Stripe session total amount is missing"
    );

  }


  // --------------------------------------------------
  // Get the tip amount from Stripe metadata
  // --------------------------------------------------

  const tipAmount =
    session.metadata?.tipAmount
      ? Number(session.metadata.tipAmount)
      : 0;


  if (
    !Number.isFinite(tipAmount) ||
    tipAmount < 0
  ) {

    throw new Error(
      "Invalid tip amount in Stripe metadata"
    );

  }


  // --------------------------------------------------
  // Retrieve the PaymentIntent and expand PaymentMethod
  // --------------------------------------------------

  const paymentIntent =
    await stripe.paymentIntents.retrieve(
      paymentIntentId,
      {
        expand: ["payment_method"]
      }
    );


  // Get the PaymentMethod used for the payment
  const paymentMethod =
    paymentIntent.payment_method as Stripe.PaymentMethod | null;


  // Safe card information from Stripe
  const cardBrand =
    paymentMethod?.card?.brand ?? null;


  const cardLast4 =
    paymentMethod?.card?.last4 ?? null;



  const result =
    await prisma.$transaction(async (tx) => {


      const payment =
        await tx.payment.findUnique({

          where: {
            bookingId
          },

          include: {
            booking: true
          }

        });


      if (!payment) {

        throw new Error(
          "Payment record not found"
        );

      }


      // Prevent duplicate webhook processing
      if (payment.status === "PAID") {

        return payment;

      }


      // --------------------------------------------------
      // Update payment with final Stripe amount + tip
      // --------------------------------------------------

      const updatedPayment =
        await tx.payment.update({

          where: {
            bookingId
          },

          data: {

            // Actual total charged by Stripe
            amount:
              totalAmount,


            // Tip selected by customer
            tipAmount:
              tipAmount,


            status:
              "PAID",


            transactionId:
              paymentIntentId,


            cardBrand,


            cardLast4,


            paidAt:
              new Date()

          },


          include: {

            booking: true

          }

        });


      // --------------------------------------------------
      // Update booking payment status
      // --------------------------------------------------

      await tx.booking.update({

        where: {
          id: bookingId
        },

        data: {

          paymentStatus:
            "PAID"

        }

      });


      return updatedPayment;

    });



  // --------------------------------------------------
  // Send payment successful email
  // --------------------------------------------------

  try {

    await sendPaymentSuccessfulNotification(
      result.booking,
      result
    );


  } catch (error) {

    console.error(
      "Stripe payment email failed:",
      error
    );

  }



  return result;

}


export async function handleStripePaymentFailed(
  session: Stripe.Checkout.Session
) {

  const bookingId =
    session.metadata?.bookingId;


  if (!bookingId) {

    throw new Error(
      "Booking ID missing from metadata"
    );

  }



  await prisma.$transaction(async (tx) => {


    await tx.payment.update({

      where: {
        bookingId
      },


      data: {

        status: "FAILED",


        transactionId:
          session.payment_intent as string

      }

    });



    await tx.booking.update({

      where: {
        id: bookingId
      },


      data: {

        paymentStatus:
          "FAILED"

      }

    });


  });

}