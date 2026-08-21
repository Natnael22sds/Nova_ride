import { Request, Response } from "express";

import {
  createBookingService,
  assignBookingService,
  getBookingsService,
  getBookingService,
  approveBookingService,
  rejectBookingService,
  updateTripStatusService,
  cancelBookingService,
  markDriverArrivedService,
  markDriverEnRouteService,
  markPassengerPickedUpService,
  completeBookingService,
  getBookingByIdService,
  getPendingBookingsService
} from "../services/booking.service";

import {
  createBookingSchema
} from "../validators/booking.validator";

import {
  successResponse,
  errorResponse
} from "../utils/apiResponse";
import { AuthRequest } from "../middlewares/auth.middleware";



export async function cancelBookingController(
  req: Request,
  res: Response
) {
  try {
    const { cancellationReason } = req.body;

    if (!cancellationReason || !cancellationReason.trim()) {
      return errorResponse(
        res,
        "Cancellation reason is required"
      );
    }

    const booking = await cancelBookingService(
      String(req.params.id),
      cancellationReason.trim()
    );

    return successResponse(
      res,
      booking,
      "Booking cancelled successfully"
    );

  } catch (error: any) {
    return errorResponse(
      res,
      error.message
    );
  }
}

export async function completeBookingController(
  req: Request,
  res: Response
){

  try{


    const booking =
      await completeBookingService(
        req.params.id as string
      );


    res.json({

      success:true,

      message:
        "Booking completed successfully",

      data:booking

    });


  }catch(error:any){


    res.status(400).json({

      success:false,

      message:error.message

    });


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
  req: Request,
  res: Response
) {

  try {

    const page =
      Number(req.query.page) || 1;


    const limit =
      Number(req.query.limit) || 10;


    const status =
      req.query.status as string | undefined;


    const paymentStatus =
      req.query.paymentStatus as string | undefined;


    const customerName =
      req.query.customerName as string | undefined;


    const bookingReference =
      req.query.bookingReference as string | undefined;


    const sortBy =
      req.query.sortBy as string | undefined;


    const order =
      (req.query.order as "asc" | "desc") || "desc";


    const result =
      await getBookingsService({

        page,

        limit,

        status,

        paymentStatus,

        customerName,

        bookingReference,

        sortBy,

        order

      });



    return successResponse(
      res,
      {

        bookings: result.bookings,


        pagination: {

          page,

          limit,


          totalItems:
            result.totalItems,


          totalPages:
            Math.ceil(
              result.totalItems / limit
            ),


          hasNext:
            page * limit < result.totalItems,


          hasPrevious:
            page > 1

        }

      }
    );


  } catch (error:any) {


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
  req: AuthRequest,
  res: Response
) {

  try {


    if (!req.user) {

      return errorResponse(
        res,
        "Unauthorized"
      );

    }


    const { approvedFare } = req.body;


    if (approvedFare === undefined || approvedFare === null) {

      return errorResponse(
        res,
        "Approved fare is required"
      );

    }



    const booking =
      await approveBookingService(

        String(req.params.id),

        req.user.userId,

        Number(approvedFare)

      );



    return successResponse(
      res,
      booking,
      "Booking approved"
    );



  } catch (error: any) {


    return errorResponse(
      res,
      error.message
    );


  }

}



export async function rejectBookingController(
  req: Request,
  res: Response
) {

  try {

    const booking =
      await rejectBookingService(
        String(req.params.id)
      );

    return successResponse(
      res,
      booking,
      "Booking rejected"
    );

  } catch (error: any) {

    return errorResponse(
      res,
      error.message
    );

  }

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

export async function getBookingByIdController(
  req: Request,
  res: Response
){

  try {


    const booking =
  await getBookingByIdService(
    String(req.params.id)
  );


    return successResponse(
      res,
      booking,
      "Booking fetched successfully"
    );


  } catch(error:any){


    return errorResponse(
      res,
      error.message
    );


  }

}



export async function getPendingBookingsController(
  req: Request,
  res: Response
){

  try {

    const bookings =
      await getPendingBookingsService();


    return successResponse(
      res,
      bookings,
      "Pending bookings fetched successfully"
    );


  } catch(error:any){

    return errorResponse(
      res,
      error.message
    );

  }

}


export async function markPassengerPickedUpController(
  req: Request,
  res: Response
){

  try {


    const booking =
      await markPassengerPickedUpService(
        req.params.id as string
      );


    res.json({

      success:true,

      message:
        "Passenger pickup recorded successfully",

      data: booking

    });


  } catch(error:any){


    res.status(400).json({

      success:false,

      message:error.message

    });


  }

}


export async function markDriverEnRouteController(
  req: Request,
  res: Response
){

  try{


    const bookingId =
      req.params.id as string;


    const booking =
      await markDriverEnRouteService(
        bookingId
      );


    res.json({

      success:true,

      message:
        "Driver is now en route",

      data:booking

    });


  }catch(error:any){


    res.status(400).json({

      success:false,

      message:error.message

    });


  }

}

export async function markDriverArrivedController(
  req: Request,
  res: Response
) {

  try {

    const bookingId = req.params.id;

    if (Array.isArray(bookingId)) {

      throw new Error(
        "Invalid booking ID"
      );

    }

    const booking =
      await markDriverArrivedService(
        bookingId
      );

    res.json({

      success: true,

      message:
        "Driver arrival recorded successfully",

      data: booking

    });

  } catch (error: any) {

    res.status(400).json({

      success: false,

      message: error.message

    });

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