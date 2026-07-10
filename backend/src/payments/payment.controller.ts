import { Request, Response } from "express";

import {
  createPaymentService,
  getPaymentsService,
  getPaymentService,
  payPaymentService
} from "./payment.service";

import { createPaymentSchema } from "./payment.validator";

import {
  successResponse,
  errorResponse
} from "../utils/apiResponse";

export async function createPaymentController(
  req: Request,
  res: Response
) {
  try {

    const validatedData =
      createPaymentSchema.parse(req.body);

    const payment =
      await createPaymentService(validatedData);

    return successResponse(
      res,
      payment,
      "Payment created successfully"
    );

  } catch (error: any) {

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

  } catch (error: any) {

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

  } catch (error: any) {

    return errorResponse(
      res,
      error.message
    );

  }

}

export async function payPaymentController(
  req: Request,
  res: Response
) {

  try {

    const { transactionId } = req.body;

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

  } catch (error: any) {

    return errorResponse(
      res,
      error.message
    );

  }

}