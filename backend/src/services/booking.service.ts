import prisma from "../prisma/prisma";
import {
  createBooking as createBookingRepository,
  assignBooking as assignBookingRepository,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  updateTripStatus,
  cancelBooking
} from "../repositories/booking.repository";
import { generateBookingReference } from "../utils/bookingReference";


export async function cancelBookingService(
 bookingId:string
){

 return cancelBooking(
   bookingId
 );

}


export async function updateTripStatusService(
  bookingId: string,
  status:
    | "DRIVER_EN_ROUTE"
    | "PASSENGER_PICKED_UP"
    | "COMPLETED"
){

  if(status === "COMPLETED") {


    const booking =
      await prisma.booking.findUnique({

        where:{
          id: bookingId
        },

        include:{
          payment:true
        }

      });


    if(!booking){

      throw new Error(
        "Booking not found"
      );

    }


    if(
      booking.paymentOption === "ONLINE" &&
      booking.paymentStatus !== "PAID"
    ){

      throw new Error(
        "Cannot complete trip. Online payment is not completed."
      );

    }


  }


  return updateTripStatus(
    bookingId,
    status
  );

}

interface GetBookingsOptions {

  page: number;

  limit: number;

  status?: string;

  paymentStatus?: string;

  customerName?: string;

  bookingReference?: string;

  sortBy?: string;

  order?: "asc" | "desc";

}



export async function getBookingsService(
  options: GetBookingsOptions
) {

  return getAllBookings(
    options
  );

}


export async function getBookingService(
  id:string
) {

  return getBookingById(id);

}


export async function approveBookingService(
  id:string
){

  return updateBookingStatus(
    id,
    "APPROVED"
  );

}


export async function rejectBookingService(
  id:string
){

  return updateBookingStatus(
    id,
    "REJECTED"
  );

}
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


    if (booking.paymentOption === "PAY_IN_CAR") {

  await prisma.payment.create({

    data: {

      bookingId: booking.id,

      provider: "CASH",

      amount: booking.estimatedFare,

      status: "PENDING"

    }

  });

}


  return booking;

}


export async function assignBookingService(
  bookingId: string,
  driverId: string,
  vehicleId: string,
  approvedById: string
) {

  return assignBookingRepository(
    bookingId,
    driverId,
    vehicleId,
    approvedById
  );

}