import api from "./axios";

export async function refundPayment(
  bookingId: string
){

  const response =
    await api.post(
      `/payments/${bookingId}/refund`
    );

  return response.data;

}