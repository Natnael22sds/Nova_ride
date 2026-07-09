import { Request, Response } from "express";

import {
  createBookingService
} from "../services/booking.service";

import {
  createBookingSchema
} from "../validators/booking.validator";

import {
  successResponse,
  errorResponse
} from "../utils/apiResponse";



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