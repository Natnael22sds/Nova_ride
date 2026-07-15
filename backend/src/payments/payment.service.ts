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


export async function createStripePaymentIntentService(
  bookingId: string
) {

  const booking =
    await prisma.booking.findUnique({

      where: {
        id: bookingId
      }

    });

  if (!booking) {
    throw new Error("Booking not found");
  }

  if (
  booking.bookingStatus !== "APPROVED"
    ) {
      throw new Error(
        "Booking must be approved before payment"
      );
    }

  if (booking.paymentOption !== "ONLINE") {
    throw new Error(
      "Only online bookings can create Stripe Payment Intents."
    );
  }


  const amount =
    Math.round(booking.estimatedFare * 100);


    const existingPayment =
        await getPaymentByBookingId(bookingId);

        if (!existingPayment) {

        await createPayment({

          bookingId,

          provider: "STRIPE",

          amount: booking.estimatedFare

        });

        }

  const paymentIntent =
    await stripe.paymentIntents.create({

      amount,

      currency: "cad",

      automatic_payment_methods: {
      enabled: true,
      allow_redirects: "never"
    },

      metadata: {
        bookingId
      }

    });


    

  return {

    paymentIntentId: paymentIntent.id,

    clientSecret: paymentIntent.client_secret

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



  if(payment.status !== "PAID"){

    throw new Error(
      "Only paid payments can be refunded"
    );

  }



  let refund;



  if(payment.provider === "STRIPE"){

    refund =
      await refundStripePayment(
        payment.transactionId!
      );

  }



  if(payment.provider === "PAYPAL"){

    refund =
      await refundPayPalPayment(
        payment.transactionId!,
        Number(payment.amount)
      );

  }



  if(!refund){

    throw new Error(
      "Refund failed"
    );

  }



  const updatedPayment =
    await prisma.payment.update({

      where:{
        bookingId
      },


      data:{

        status:"REFUNDED",

        refundedAt:
          new Date(),

        refundTransactionId:
          refund.id

      },


      include:{
        booking:true
      }

    });





  await prisma.booking.update({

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





  // Send refund email after database update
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



  return refund;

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

  // Check booking exists
  const booking =
    await prisma.booking.findUnique({

      where: {
        id: bookingId
      }

    });


  if (!booking) {
    throw new Error("Booking not found");
  }


  // Prevent duplicate payment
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

    amount: booking.estimatedFare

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
  paymentIntent: Stripe.PaymentIntent
) {

  const bookingId =
    paymentIntent.metadata.bookingId;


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
              paymentIntent.id,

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



  // Send email AFTER transaction completes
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
  paymentIntent: Stripe.PaymentIntent
) {

  const bookingId =
    paymentIntent.metadata.bookingId;

  if (!bookingId) {
    throw new Error("Booking ID missing from metadata");
  }

  await prisma.$transaction(async (tx) => {

    await tx.payment.update({

      where: {
        bookingId
      },

      data: {

        status: "FAILED",

        transactionId: paymentIntent.id

      }

    });

    await tx.booking.update({

      where: {
        id: bookingId
      },

      data: {

        paymentStatus: "FAILED"

      }

    });

  });

}