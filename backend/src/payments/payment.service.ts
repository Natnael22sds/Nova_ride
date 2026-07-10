import {
  createPayment,
  getPayments,
  getPayment,
  updatePaymentStatus
} from "./payment.repository";

export async function createPaymentService(data: any) {
  return createPayment(data);
}

export async function getPaymentsService() {
  return getPayments();
}

export async function getPaymentService(id: string) {
  return getPayment(id);
}

export async function payPaymentService(
  id: string,
  transactionId: string
) {
  return updatePaymentStatus(
    id,
    transactionId
  );
}