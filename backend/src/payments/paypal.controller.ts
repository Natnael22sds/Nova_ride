import { Request, Response } from "express";

import {
  createPayPalOrderService,
  capturePayPalOrderService
} from "./paypal.service";

import {
  successResponse,
  errorResponse
} from "../utils/apiResponse";




// Create PayPal Order

export async function createPayPalOrderController(
  req: Request,
  res: Response
) {

  try {


    const {
      bookingId
    } = req.body;



    const order =
      await createPayPalOrderService(
        bookingId
      );



    const approvalUrl =
      order.links.find(
        (link:any) =>
          link.rel === "approve"
      )?.href;



    return successResponse(
      res,
      {
        orderId:
          order.id,

        approvalUrl

      },
      "PayPal order created successfully"
    );



  } catch(error:any){


    return errorResponse(
      res,
      error.message
    );

  }

}





// Capture PayPal Payment

export async function capturePayPalOrderController(
  req: Request,
  res: Response
) {

  try {

    const {
      orderId
    } = req.body;


    const result =
      await capturePayPalOrderService(
        orderId
      );


    return successResponse(
      res,
      result,
      "PayPal payment captured successfully"
    );


  // } catch(error:any) {


  //   return errorResponse(
  //     res,
  //     error.message
  //   );

  // }


 } catch(error:any){


  console.error(
    "PayPal Capture Error:",
    error
  );


  return errorResponse(
    res,
    error.message
  );

}

}