import prisma from "../prisma/prisma";
import {
  createBooking as createBookingRepository,
  assignBooking as assignBookingRepository,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  updateTripStatus,
  cancelBooking,
  markDriverArrived,
  markDriverEnRoute,
  markPassengerPickedUp,
  completeBooking
} from "../repositories/booking.repository";
import { generateBookingReference } from "../utils/bookingReference";
import {
  sendBookingCreatedNotification,
  sendDriverAssignedCustomerNotification,
  sendDriverAssignedDriverNotification,
  sendBookingApprovedNotification,
  sendBookingCancelledNotification,
  sendDriverArrivedNotification,
  sendDriverEnRouteNotification,
  sendPassengerPickedUpNotification,
  sendBookingCompletedNotification
} from "../notifications/notification.service";


export async function cancelBookingService(
  bookingId:string
){

  const booking =
    await cancelBooking(
      bookingId
    );



  try {

    await sendBookingCancelledNotification(
      booking
    );


  } catch(error){

    console.error(
      "Booking cancellation email failed:",
      error
    );

  }



  return booking;

}



export async function completeBookingService(
  bookingId:string
){

  const booking =
    await completeBooking(
      bookingId
    );


  try{

    await sendBookingCompletedNotification(
      booking
    );


  }catch(error){

    console.error(
      "Booking completed email failed:",
      error
    );

  }


  return booking;

}


export async function markPassengerPickedUpService(
  bookingId: string
) {


  const booking =
    await markPassengerPickedUp(
      bookingId
    );


  try {

    await sendPassengerPickedUpNotification(
      booking
    );


  } catch(error) {

    console.error(
      "Passenger picked up email failed:",
      error
    );

  }


  return booking;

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

export async function markDriverEnRouteService(
  bookingId:string
){

  const booking =
    await markDriverEnRoute(
      bookingId
    );


  try{

    await sendDriverEnRouteNotification(
      booking
    );


  }catch(error){

    console.error(
      "Driver en route email failed:",
      error
    );

  }


  return booking;

}


export async function markDriverArrivedService(
  bookingId: string
) {

  const booking =
    await markDriverArrived(
      bookingId
    );


  try {

    await sendDriverArrivedNotification(
      booking
    );

  } catch (error) {

    console.error(
      "Driver arrived email failed:",
      error
    );

  }


  return booking;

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

  const booking =
    await updateBookingStatus(
      id,
      "APPROVED"
    );


  try {

    await sendBookingApprovedNotification(
      booking
    );

  } catch(error){

    console.error(
      "Approval email failed:",
      error
    );

  }


  return booking;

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


          try {

        await sendBookingCreatedNotification(
          booking
        );

        } catch(error){

        console.error(
          "Booking email failed:",
          error
        );

        }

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
){

  const booking =
    await assignBookingRepository(
      bookingId,
      driverId,
      vehicleId,
      approvedById
    );


  if(!booking){

    throw new Error(
      "Booking assignment failed"
    );

  }



  try {

    await sendDriverAssignedCustomerNotification(
      booking
    );


  } catch(error){

    console.error(
      "Customer driver assignment email failed:",
      error
    );

  }




  try {

    await sendDriverAssignedDriverNotification(
      booking
    );


  } catch(error){

    console.error(
      "Driver assignment email failed:",
      error
    );

  }




  return booking;

}