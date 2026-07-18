import { Request, Response } from "express";

import {
  createDriverService,
  getDriversService,
  getAvailableDriversService,
  getDriverByIdService,
  updateDriverService,
  updateDriverStatusService
} from "./driver.service";
import {
  DriverStatus
} from "@prisma/client";
import {
  createDriverSchema,
  updateDriverSchema,
  updateDriverStatusSchema
} from "./driver.validator";

import {
  successResponse,
  errorResponse,
} from "../utils/apiResponse";


export async function getDriverByIdController(
  req: Request,
  res: Response
) {

  try {

    const driver =
      await getDriverByIdService(
        String(req.params.id)
      );

    return successResponse(
      res,
      driver
    );

  } catch(error:any) {

    return errorResponse(
      res,
      error.message
    );

  }

}

export async function updateDriverController(
  req: Request,
  res: Response
) {

  try {

    const driver =
    await updateDriverService(
      String(req.params.id),
      req.body
    );

    return successResponse(
      res,
      driver,
      "Driver updated successfully"
    );

  } catch(error:any) {

    return errorResponse(
      res,
      error.message
    );

  }

}


export async function getAvailableDriversController(
  req: Request,
  res: Response
) {

  try {

    const drivers =
      await getAvailableDriversService();


    return successResponse(
      res,
      drivers
    );


  } catch(error:any) {

    return errorResponse(
      res,
      error.message
    );

  }

}



export async function createDriverController(
  req: Request,
  res: Response
) {

  try {


    const data =
      createDriverSchema.parse(
        req.body
      );


    const driver =
      await createDriverService(
        data
      );


    return successResponse(
      res,
      driver,
      "Driver created successfully"
    );


  } catch(error:any) {


    return errorResponse(
      res,
      error.message
    );


  }

}

export async function updateDriverStatusController(
  req: Request,
  res: Response
) {

  try {


    const data =
      updateDriverStatusSchema.parse(
        req.body
      );


    const driver =
      await updateDriverStatusService(

        String(req.params.id),

        data.status as DriverStatus

      );


    return successResponse(
      res,
      driver,
      "Driver status updated successfully"
    );


  } catch(error:any) {


    return errorResponse(
      res,
      error.message
    );


  }

}



export async function getDriversController(
  req: Request,
  res: Response
) {

  try {


    const drivers =
      await getDriversService();


    return successResponse(
      res,
      drivers
    );


  } catch(error:any) {


    return errorResponse(
      res,
      error.message
    );


  }

}