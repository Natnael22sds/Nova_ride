import {
 Request,
 Response
} from "express";


import {
 getDispatcherDashboardService
} from "./dispatcher.service";


import {
 successResponse,
 errorResponse
} from "../utils/apiResponse";



export async function getDispatcherDashboardController(
 req: Request,
 res: Response
){

 try {


  const dashboard =
    await getDispatcherDashboardService();



  return successResponse(
    res,
    dashboard
  );


 }
 catch(error:any){


  return errorResponse(
    res,
    error.message
  );


 }


}