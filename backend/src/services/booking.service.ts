import prisma from "../prisma/prisma";
import {
  PaymentOption
} from "@prisma/client";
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
  completeBooking,
  findPendingBookings,
  approveBooking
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
  sendBookingCompletedNotification,
  sendAdminNewBookingNotification
} from "../notifications/notification.service";
import {
  findBookingById
} from "../repositories/booking.repository";
import {
  createStripeCheckoutSessionService
} from "../payments/payment.service";


import{createPayPalOrderService}from "../payments/paypal.service";

export async function getBookingByIdService(
  id:string
){

  const booking =
    await findBookingById(id);


  if(!booking){

    throw new Error(
      "Booking not found"
    );

  }


  return booking;

}


export async function getPendingBookingsService(){

  return findPendingBookings();

}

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


  if (
  (
    booking.paymentOption === "CARD" ||
    booking.paymentOption === "PAYPAL"
  ) &&
  booking.paymentStatus !== "PAID"
) {

  throw new Error(
    "Cannot complete trip. Payment has not been completed."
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
  bookingId: string,
  approvedById: string
) {

  const booking =
    await prisma.booking.findUnique({

      where: {
        id: bookingId
      }

    });

  if (!booking) {

    throw new Error(
      "Booking not found"
    );

  }

  if (
    booking.bookingStatus === "APPROVED"
  ) {

    throw new Error(
      "Booking is already approved"
    );

  }

  const approvedBooking =
    await approveBooking(
      bookingId,
      approvedById
    );

  let paymentLink: string | null = null;

  if (
    approvedBooking.paymentOption === "CARD"
  ) {

    try {

      const payment =
        await createStripeCheckoutSessionService(
          approvedBooking.id
        );

      paymentLink =
        payment.paymentUrl;

    } catch (error) {

      console.error(
        "Stripe checkout creation failed:",
        error
      );

    }

  }

  else if (
    approvedBooking.paymentOption === "PAYPAL"
  ) {

    try {

      const order =
        await createPayPalOrderService(
          approvedBooking.id
        );

      paymentLink =
        order.links?.find(
          (link: any) =>
            link.rel === "approve"
        )?.href ?? null;

    } catch (error) {

      console.error(
        "PayPal order creation failed:",
        error
      );

    }

  }

  try {

    await sendBookingApprovedNotification(
      approvedBooking,
      paymentLink
    );

  } catch (error) {

    console.error(
      "Approval email failed:",
      error
    );

  }

  return approvedBooking;

}


export async function rejectBookingService(
  id:string
){

  return updateBookingStatus(
    id,
    "REJECTED"
  );

}
export interface BookingInput {

  customerName: string;

  customerEmail: string;

  customerPhone: string;


  routeFareId: string;


  pickupDateTime: string;


  passengers: number;


  luggage?: number;


  flightNumber?: string;


  notes?: string;
  preferredVehicleType?:
  | "SEDAN"
  | "SUV"
  | "HIGHLANDER"
  | "VAN";


  paymentOption: PaymentOption;

}


export async function createBookingService(
  data: BookingInput
) {

  const bookingReference =
    generateBookingReference();



  const routeFare =
    await prisma.routeFare.findUnique({

      where:{
        id:data.routeFareId
      }

    });



  if(!routeFare){

    throw new Error(
      "Selected route is not available. Please contact NovaRide dispatcher."
    );

  }



  if(!routeFare.active){

    throw new Error(
      "This route is currently unavailable."
    );

  }




  const booking =
    await createBookingRepository({

      bookingReference,


      customerName:
        data.customerName,


      customerEmail:
        data.customerEmail,


      customerPhone:
        data.customerPhone,



      pickupAddress:
        routeFare.pickupAddress,


      destinationAddress:
        routeFare.destinationAddress,



      pickupDateTime:
        new Date(data.pickupDateTime),



      passengers:
        data.passengers,


      luggage:
        data.luggage,



      flightNumber:
        data.flightNumber,



      notes:
        data.notes,



      paymentOption:
        data.paymentOption,



      preferredVehicleType:
        data.preferredVehicleType,



      routeFare:{
        connect:{
          id:routeFare.id
        }
      },



      baseFare:
        routeFare.fare,



      estimatedFare:
        routeFare.fare,



      paymentStatus:
        "PENDING",



      bookingStatus:
        "PENDING"

    });





  try{

    await sendBookingCreatedNotification(
      booking
    );

  }catch(error){

    console.error(
      "Customer booking email failed:",
      error
    );

  }





  try{

    await sendAdminNewBookingNotification(
      booking
    );

  }catch(error){

    console.error(
      "Admin notification email failed:",
      error
    );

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