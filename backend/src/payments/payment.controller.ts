import { Request, Response } from "express";
import {
  createPaymentSchema,
  markPaymentPaidSchema,
  markPaymentFailedSchema
} from "./payment.validator";

import {
  createPaymentService,
  getPaymentService,
  getBookingPaymentService,
  payPaymentService,
  failPaymentService,
  getPaymentsService,
  markCashPaymentPaidService,
  refundPaymentService,
  getRefundedPaymentsService,
  createStripeCheckoutSessionService,
  getCheckoutPaymentInfoService
} from "./payment.service";
import {
  successResponse,
  errorResponse
} from "../utils/apiResponse";
import prisma from "../prisma/client";

export async function refundPaymentController(
  req: Request,
  res: Response
) {

  try {

    const bookingId =
      String(req.params.bookingId);

    if (!bookingId) {

      return errorResponse(
        res,
        "Booking ID is required"
      );

    }

    const refund =
      await refundPaymentService(
        bookingId
      );

    return successResponse(
      res,
      refund,
      "Payment refunded successfully"
    );

  } catch (error: any) {

    console.error(
      "Refund Error:",
      error
    );

    return errorResponse(
      res,
      error.message ||
      "Refund failed"
    );

  }

}


export async function getCheckoutPaymentInfoController(
  req: Request,
  res: Response
) {

  try {

    const bookingId =
      String(req.params.bookingId);


    if (!bookingId) {

      return errorResponse(
        res,
        "Booking ID is required"
      );

    }


    const booking =
      await getCheckoutPaymentInfoService(
        bookingId
      );


    return successResponse(
      res,
      booking
    );


  } catch (error: any) {

    console.error(
      "Checkout information error:",
      error
    );


    return errorResponse(
      res,
      error.message ||
      "Unable to load checkout information"
    );

  }

}


export async function createStripeCheckoutSessionController(
  req: Request,
  res: Response
) {

  try {

    const bookingId =
      String(req.params.bookingId);


    if (!bookingId) {

      return errorResponse(
        res,
        "Booking ID is required"
      );

    }


    const rawTipAmount =
      req.body?.tipAmount ?? 0;


    const tipAmount =
      Number(rawTipAmount);


    if (
      !Number.isFinite(tipAmount) ||
      tipAmount < 0
    ) {

      return errorResponse(
        res,
        "Invalid tip amount"
      );

    }


    const payment =
      await createStripeCheckoutSessionService(
        bookingId,
        tipAmount
      );


    return successResponse(
      res,
      payment,
      "Stripe checkout session created"
    );


  } catch (error: any) {

    console.error(
      "Stripe Checkout Error:",
      error
    );


    return errorResponse(
      res,
      error.message ||
      "Unable to create Stripe checkout session"
    );

  }

}

export async function getRefundedPaymentsController(
  req: Request,
  res: Response
){

try{


const payments =
await getRefundedPaymentsService();



return successResponse(
 res,
 payments
);


}catch(error:any){


return errorResponse(
 res,
 error.message
);


}


}

export async function completeCashPaymentController(
  req: Request,
  res: Response
){

 try {

   const bookingId = String(req.params.bookingId);


   const payment =
     await markCashPaymentPaidService(
       bookingId
     );


   res.json({

     success:true,

     message:
       "Cash payment completed",

     data: payment

   });


 } catch(error:any){

   res.status(400).json({

     success:false,

     message:error.message

   });

 }

}


export async function createPaymentController(
  req: Request,
  res: Response
) {

  try {

  const {
  bookingId,
  provider
} =
createPaymentSchema.parse(req.body);


    const payment =
      await createPaymentService(
        bookingId,
        provider
      );


    return successResponse(
      res,
      payment,
      "Payment created successfully"
    );


  } catch(error:any) {

    return errorResponse(
      res,
      error.message
    );

  }

}



export async function getPaymentController(
  req: Request,
  res: Response
) {

  try {

    const payment =
      await getPaymentService(
        String(req.params.id)
      );


    return successResponse(
      res,
      payment
    );


  } catch(error:any) {

    return errorResponse(
      res,
      error.message
    );

  }

}



export async function getBookingPaymentController(
  req: Request,
  res: Response
) {

  try {

    const payment =
      await getBookingPaymentService(
        String(req.params.bookingId)
      );


    return successResponse(
      res,
      payment
    );


  } catch(error:any) {

    return errorResponse(
      res,
      error.message
    );

  }

}



export async function markPaymentPaidController(
  req: Request,
  res: Response
) {

  try {

  const {
    transactionId
  } =
  markPaymentPaidSchema.parse(req.body);

    const payment =
      await payPaymentService(
        String(req.params.id),
        transactionId
      );


    return successResponse(
      res,
      payment,
      "Payment completed successfully"
    );


  } catch(error:any) {

    return errorResponse(
      res,
      error.message
    );

  }

}



export async function markPaymentFailedController(
  req: Request,
  res: Response
) {

  try {

   const {
      reason
    } =
    markPaymentFailedSchema.parse(req.body);


    const payment =
      await failPaymentService(
        String(req.params.id),
        reason
      );


    return successResponse(
      res,
      payment,
      "Payment failed"
    );


  } catch(error:any) {

    return errorResponse(
      res,
      error.message
    );

  }

}



export async function getPaymentsController(
  req: Request,
  res: Response
) {

  try {

    const payments =
      await getPaymentsService();


    return successResponse(
      res,
      payments
    );


  } catch(error:any) {

    return errorResponse(
      res,
      error.message
    );

  }

}