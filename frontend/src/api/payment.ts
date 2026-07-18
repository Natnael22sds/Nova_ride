import api from "./axios";

export async function refundPayment(
  bookingId: string
) {

  const response =
    await api.post(
      `/payments/${bookingId}/refund`
    );

  return response.data;

}

export async function getRefundedPayments(){

const response =
await api.get(
 "/payments/refunds"
);


return response.data;

}