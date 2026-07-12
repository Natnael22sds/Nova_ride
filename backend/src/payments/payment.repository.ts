import prisma from "../prisma/client";


export async function createPayment(
  data: {
    bookingId: string;
    provider: "STRIPE" | "PAYPAL" | "CASH";
    amount: number;
  }
) {

  return prisma.payment.create({

    data: {

      bookingId: data.bookingId,

      provider: data.provider,

      amount: data.amount,

      status: "PENDING"

    }

  });

}



export async function getPaymentByBookingId(
  bookingId: string
) {

  return prisma.payment.findUnique({

    where: {

      bookingId

    },

    include: {

      booking: true

    }

  });

}



export async function getPaymentById(
  id: string
) {

  return prisma.payment.findUnique({

    where: {

      id

    },

    include: {

      booking: true

    }

  });

}



export async function markPaymentPaid(
  paymentId: string,
  transactionId?: string
) {

  return prisma.$transaction(async (tx) => {


    const payment =
      await tx.payment.update({

        where: {

          id: paymentId

        },

        data: {

          status: "PAID",

          transactionId,

          paidAt: new Date()

        }

      });



    await tx.booking.update({

      where: {

        id: payment.bookingId

      },

      data: {

        paymentStatus: "PAID"

      }

    });



    return payment;


  });

}



export async function markPaymentFailed(
  paymentId: string,
  reason?: string
) {

  return prisma.$transaction(async (tx) => {


    const payment =
      await tx.payment.update({

        where: {

          id: paymentId

        },

        data: {

          status: "FAILED",

          failureReason: reason

        }

      });



    await tx.booking.update({

      where: {

        id: payment.bookingId

      },

      data: {

        paymentStatus: "FAILED"

      }

    });



    return payment;


  });

}



export async function getPayments() {

  return prisma.payment.findMany({

    include: {

      booking: true

    },

    orderBy: {

      createdAt: "desc"

    }

  });

}