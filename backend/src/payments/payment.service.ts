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
  bookingId: string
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

        amount:
          booking.approvedFare,

        currency: "CAD",

        status: "PENDING"

      }

    });

  }




  const session =
    await stripe.checkout.sessions.create({

      payment_method_types: [
        "card"
      ],



      line_items: [

        {

          price_data: {

            currency: "cad",



            product_data: {

              name:
                `NovaRide Booking ${booking.bookingReference}`,

              description:
                `${booking.pickupAddress} → ${booking.destinationAddress}`

            },



            unit_amount:
              Math.round(
                booking.approvedFare * 100
              )

          },



          quantity: 1

        }

      ],



      mode: "payment",



      success_url:
        `${process.env.FRONTEND_URL}/PaymentSuccessStripe`,



      cancel_url:
        `${process.env.FRONTEND_URL}/payment-cancel`,



      metadata: {

        bookingId:
          booking.id,

        bookingReference:
          booking.bookingReference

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



  const result =
    await prisma.$transaction(async (tx) => {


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
          "Payment record not found"
        );

      }



      // Prevent duplicate webhook processing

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


            transactionId:
              session.payment_intent as string,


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





  // Send email after database update

  try {


    await sendPaymentSuccessfulNotification(
      result.booking,
      result
    );


  } catch(error){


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