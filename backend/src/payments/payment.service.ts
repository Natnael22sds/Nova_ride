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


  await prisma.$transaction(async (tx) => {


    const payment =
      await tx.payment.findUnique({

        where: {
          bookingId
        }

      });


    if (!payment) {

      throw new Error(
        "Payment record not found for booking"
      );

    }


    // Prevent duplicate PayPal payment updates
    if (payment.status === "PAID") {

      return;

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

  }

});



    await tx.booking.update({

      where: {
        id: bookingId
      },

      data: {

        paymentStatus: "PAID"

      }

    });


  });


  return bookingId;

}


export async function refundPaymentService(
 bookingId:string
){

 const payment =
   await prisma.payment.findUnique({

     where:{
       bookingId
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


if (payment.provider === "PAYPAL") {

  refund =
    await refundPayPalPayment(
      payment.transactionId!,
      Number(payment.amount)
    );

}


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

   }

 });


 await prisma.booking.update({

   where:{
     id:bookingId
   },

   data:{

     paymentStatus:"REFUNDED",

     bookingStatus:"CANCELLED",

     cancelledAt:
       new Date()

   }

 });


 return refund;

}

export async function markCashPaymentPaidService(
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

    if(payment.provider !== "CASH"){
    throw new Error(
      "Only cash payments can be completed this way"
    );
}


  if (payment.status === "PAID") {

    throw new Error(
      "Cash payment already completed"
    );

  }


  return prisma.payment.update({

    where:{
      id: payment.id
    },

    data:{

      status:"PAID",

      paidAt:new Date()

    }

  });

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
    throw new Error("Booking ID missing from metadata");
  }

  await prisma.$transaction(async (tx) => {

    await tx.payment.update({

      where: {
        bookingId
      },

      data: {

        status: "PAID",

        transactionId: paymentIntent.id,

        paidAt: new Date()

      }

    });

    await tx.booking.update({

      where: {
        id: bookingId
      },

      data: {

        paymentStatus: "PAID"

      }

    });

  });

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