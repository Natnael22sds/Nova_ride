import { Request, Response } from "express";

import {
  createDriverService,
  getDriversService,
  getAvailableDriversService
} from "./driver.service";

import { createDriverSchema } from "./driver.validator";

import {
  successResponse,
  errorResponse,
} from "../utils/apiResponse";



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