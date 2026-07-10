import prisma from "../prisma/client";

export async function createPayment(data: any) {
  return prisma.payment.create({
    data,
    include: {
      booking: true
    }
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

export async function getPayment(id: string) {
  return prisma.payment.findUnique({
    where: {
      id
    },
    include: {
      booking: true
    }
  });
}

export async function updatePaymentStatus(
  id: string,
  transactionId: string
) {
  return prisma.payment.update({
    where: {
      id
    },
    data: {
      status: "PAID",
      transactionId,
      paidAt: new Date()
    },
    include: {
      booking: true
    }
  });
}