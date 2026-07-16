import api from "./axios";


export async function assignBooking(
  bookingId: string,
  driverId: string,
  vehicleId: string
){

  try {

    const response =
      await api.patch(

        `/bookings/${bookingId}/assign`,

        {
          driverId,
          vehicleId
        }

      );


    return response.data;


  } catch(error:any){

    console.error(
      "Assign booking API error:",
      error.response?.data || error
    );


    throw error;

  }

}