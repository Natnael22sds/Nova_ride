import { Request, Response } from "express";

import {
  createBookingService,
  assignBookingService,
  getBookingsService,
  getBookingService,
  approveBookingService,
  rejectBookingService
} from "../services/booking.service";

import {
  createBookingSchema
} from "../validators/booking.validator";

import {
  successResponse,
  errorResponse
} from "../utils/apiResponse";

import {
  updateTripStatusService
} from "../services/booking.service";
import {
 cancelBookingService
} from "../services/booking.service";

export async function cancelBookingController(
 req:Request,
 res:Response
){

 try {

  const booking =
    await cancelBookingService(
      String(req.params.id)
    );


  return successResponse(
    res,
    booking,
    "Booking cancelled successfully"
  );


 }catch(error:any){

  return errorResponse(
    res,
    error.message
  );

 }

}

export async function updateTripStatusController(
  req: Request,
  res: Response
){

  try {

    const booking =
      await updateTripStatusService(
        String(req.params.id),
        req.body.status
      );


    return successResponse(
      res,
      booking,
      "Trip status updated successfully"
    );


  } catch(error:any){

    return errorResponse(
      res,
      error.message
    );

  }

}


export async function getBookingsController(
 req:Request,
 res:Response
){

 try {

  const bookings =
    await getBookingsService();

  return successResponse(
    res,
    bookings
  );


 } catch(error:any){

  return errorResponse(
    res,
    error.message
  );

 }

}



export async function getBookingController(
 req:Request,
 res:Response
){

 try {

  const booking =
    await getBookingService(
      String(req.params.id)
    );


  return successResponse(
    res,
    booking
  );


 }catch(error:any){

  return errorResponse(
    res,
    error.message
  );

 }

}



export async function approveBookingController(
 req:Request,
 res:Response
){

 const booking =
 await approveBookingService(
   String(req.params.id)
 );


 return successResponse(
  res,
  booking,
  "Booking approved"
 );

}



export async function rejectBookingController(
 req:Request,
 res:Response
){

 const booking =
 await rejectBookingService(
   String(req.params.id)
 );


 return successResponse(
  res,
  booking,
  "Booking rejected"
 );

}

export async function createBookingController(
  req: Request,
  res: Response
) {

  try {

    const validatedData =
      createBookingSchema.parse(req.body);


    const booking =
      await createBookingService(
        validatedData
      );


    return successResponse(
      res,
      booking,
      "Booking created successfully"
    );


  } catch(error:any){

    return errorResponse(
      res,
      error.message
    );

  }

}

export async function assignBookingController(
  req: Request,
  res: Response
) {

  try {

    const {
      driverId,
      vehicleId
    } = req.body;


    const approvedById =
      (req as any).user.userId;


    const booking =
      await assignBookingService(
        String(req.params.id),
        driverId,
        vehicleId,
        approvedById
      );


    return successResponse(
      res,
      booking,
      "Booking assigned successfully"
    );


  } catch(error:any) {

    return errorResponse(
      res,
      error.message
    );

  }

}