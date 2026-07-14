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
  createStripePaymentIntentService,
  markCashPaymentPaidService,
  refundPaymentService
} from "./payment.service";

import {
  createPayPalOrderService
}from "./paypal.service";

import {
  successResponse,
  errorResponse
} from "../utils/apiResponse";
import {
  capturePayPalOrderService
} from "./paypal.service";

import {
  handlePayPalPaymentSucceeded
} from "./payment.service";


export async function paypalSuccessController(
 req:Request,
 res:Response
){

 try {


  const orderId =
    String(req.query.token);


  const capture =
    await capturePayPalOrderService(
      orderId
    );


  await handlePayPalPaymentSucceeded(
    capture.capture,
    capture.bookingId
  );


  return res.json({

    success:true,

    message:
      "PayPal payment completed",

    data:capture

  });


 }catch(error:any){


  return res.status(400).json({

    success:false,

    message:error.message

  });


 }

}


export async function refundPaymentController(
 req:Request,
 res:Response
){

 try{

  const refund =
   await refundPaymentService(
     String(req.params.bookingId)
   );


  return successResponse(
    res,
    refund,
    "Payment refunded successfully"
  );


 }catch(error:any){

  return errorResponse(
    res,
    error.message
  );

 }

}


export async function createPaymentIntentController(
  req: Request,
  res: Response
) {

  try {

    const paymentIntent =
      await createStripePaymentIntentService(
        String(req.params.bookingId)
      );

    return successResponse(
      res,
      paymentIntent,
      "Stripe Payment Intent created successfully"
    );

  } catch (error: any) {

    return errorResponse(
      res,
      error.message
    );

  }

}


export async function createPayPalOrderController(
 req:Request,
 res:Response
){

try{

 const order =
 await createPayPalOrderService(
   String(req.params.bookingId)
 );


 return successResponse(
   res,
   order,
   "PayPal order created"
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