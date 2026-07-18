import { Request, Response } from "express";


import {

 createVehicleService,

 getVehiclesService,

 getAvailableVehiclesService,

 getVehicleByIdService,

 updateVehicleService,

 updateVehicleStatusService

} from "./vehicle.service";


import {

 createVehicleSchema,

 updateVehicleSchema,

 updateVehicleStatusSchema

} from "./vehicle.validator";


import {

 successResponse,

 errorResponse

} from "../utils/apiResponse";


import {
 VehicleStatus
} from "@prisma/client";





export async function createVehicleController(
 req:Request,
 res:Response
){

 try {


  const data =
    createVehicleSchema.parse(
      req.body
    );


  const vehicle =
    await createVehicleService(
      data
    );


  return successResponse(
    res,
    vehicle,
    "Vehicle created successfully"
  );


 }catch(error:any){


  return errorResponse(
    res,
    error.message
  );


 }

}







export async function getVehiclesController(
 req:Request,
 res:Response
){

 try {


  const vehicles =
    await getVehiclesService();


  return successResponse(
    res,
    vehicles
  );


 }catch(error:any){


  return errorResponse(
    res,
    error.message
  );


 }

}








export async function getAvailableVehiclesController(
  req: Request,
  res: Response
) {

  try {


    const type =
      req.query.type as string | undefined;



    const vehicles =
      await getAvailableVehiclesService(
        type
      );



    return successResponse(
      res,
      vehicles
    );


  } catch(error:any) {


    return errorResponse(
      res,
      error.message
    );


  }

}









export async function getVehicleByIdController(
 req:Request,
 res:Response
){

 try {


  const vehicle =
    await getVehicleByIdService(

      String(req.params.id)

    );


  return successResponse(
    res,
    vehicle
  );


 }catch(error:any){


  return errorResponse(
    res,
    error.message
  );


 }

}









export async function updateVehicleController(
 req:Request,
 res:Response
){

 try {


  const data =
    updateVehicleSchema.parse(
      req.body
    );


  const vehicle =
    await updateVehicleService(

      String(req.params.id),

      data

    );


  return successResponse(
    res,
    vehicle,
    "Vehicle updated successfully"
  );


 }catch(error:any){


  return errorResponse(
    res,
    error.message
  );


 }

}









export async function updateVehicleStatusController(
 req:Request,
 res:Response
){

 try {


  const data =
    updateVehicleStatusSchema.parse(
      req.body
    );



  const vehicle =
    await updateVehicleStatusService(

      String(req.params.id),

      data.status as VehicleStatus

    );



  return successResponse(
    res,
    vehicle,
    "Vehicle status updated successfully"
  );


 }catch(error:any){


  return errorResponse(
    res,
    error.message
  );


 }

}

