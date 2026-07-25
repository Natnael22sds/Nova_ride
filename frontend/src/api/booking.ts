import api from "./axios";



export async function approveBooking(
  bookingId: string,
  approvedFare: number
) {

  const response =
    await api.patch(
      `/bookings/${bookingId}/approve`,
      {
        approvedFare
      }
    );

  return response.data;

}





export async function markDriverEnRoute(
  bookingId: string
) {

  const response =
    await api.patch(
      `/bookings/${bookingId}/en-route`
    );

  return response.data;

}





export async function markDriverArrived(
  bookingId: string
) {

  const response =
    await api.patch(
      `/bookings/${bookingId}/arrived`
    );

  return response.data;

}





export async function markPassengerPickedUp(
  bookingId: string
) {

  const response =
    await api.patch(
      `/bookings/${bookingId}/picked-up`
    );

  return response.data;

}





export async function completeBooking(
  bookingId: string
) {

  const response =
    await api.patch(
      `/bookings/${bookingId}/complete`
    );

  return response.data;

}





export async function cancelBooking(
  bookingId: string
) {

  const response =
    await api.patch(
      `/bookings/${bookingId}/cancel`
    );

  return response.data;

}