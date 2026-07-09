import { createBooking as createBookingRepository } from "../repositories/booking.repository";
import { generateBookingReference } from "../utils/bookingReference";


interface BookingInput {
  customerName: string;
  customerEmail: string;
  customerPhone: string;

  pickupAddress: string;
  destinationAddress: string;

  pickupDateTime: string;

  passengers: number;
  luggage?: number;

  flightNumber?: string;
  notes?: string;

  estimatedFare: number;

  paymentOption: "ONLINE" | "PAY_IN_CAR";
}


export async function createBookingService(
  data: BookingInput
) {

  const bookingReference =
    generateBookingReference();


  const booking =
    await createBookingRepository({

      bookingReference,

      ...data,

      pickupDateTime:
        new Date(data.pickupDateTime),

      paymentStatus:
        data.paymentOption === "ONLINE"
          ? "PENDING"
          : "PENDING",

      bookingStatus:
        "PENDING"

    });


  return booking;

}