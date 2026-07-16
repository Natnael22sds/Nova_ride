import { Request, Response } from "express";

import {
  completeTripService
} from "./completeTrip.service";


export async function completeTripController(
  req:Request,
  res:Response
){

try{


const token =
  String(req.params.token);



const booking =
 await completeTripService(
   token
 );


return res.json({

 success:true,

 message:
 "Trip completed successfully 🚕",

 booking

});



}catch(error:any){


return res.status(400).json({

 success:false,

 message:
 error.message

});


}


}