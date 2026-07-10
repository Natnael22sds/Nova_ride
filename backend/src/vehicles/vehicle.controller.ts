import { Request, Response } from "express";

import {
  createVehicleService,
  getVehiclesService
} from "./vehicle.service";

import { createVehicleSchema } from "./vehicle.validator";

import {
  successResponse,
  errorResponse
} from "../utils/apiResponse";

import {
  getAvailableVehiclesService
} from "./vehicle.service";

export async function getAvailableVehiclesController(
  req: Request,
  res: Response
){

  try {

    const vehicles =
      await getAvailableVehiclesService();


    return successResponse(
      res,
      vehicles
    );


  } catch(error:any){

    return errorResponse(
      res,
      error.message
    );

  }

}

export async function createVehicleController(
  req: Request,
  res: Response
) {
  try {

    const data =
      createVehicleSchema.parse(req.body);

    const vehicle =
      await createVehicleService(data);

    return successResponse(
      res,
      vehicle,
      "Vehicle created successfully"
    );

  } catch (error: any) {

    return errorResponse(
      res,
      error.message
    );

  }
}

export async function getVehiclesController(
  req: Request,
  res: Response
) {

  try {

    const vehicles =
      await getVehiclesService();

    return successResponse(
      res,
      vehicles
    );

  } catch (error: any) {

    return errorResponse(
      res,
      error.message
    );

  }

}