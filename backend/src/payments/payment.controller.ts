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
  getRefundedPaymentsService
} from "./payment.service";
import {
  successResponse,
  errorResponse
} from "../utils/apiResponse";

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