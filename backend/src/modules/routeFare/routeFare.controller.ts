import {
 Request,
 Response
} from "express";


import {
 createRouteFareService,
 getRouteFaresService
} from "./routeFare.service";



export async function createRouteFareController(
 req: Request,
 res: Response
){

 try {


  const routeFare =
    await createRouteFareService(
      req.body
    );


  res.status(201).json({

    success:true,

    message:
      "Route fare created successfully",

    data:routeFare

  });


 } catch(error:any){


  res.status(400).json({

    success:false,

    message:error.message

  });


 }

}

export async function getRouteFaresController(
 req:Request,
 res:Response
){

 try{


  const routes =
    await getRouteFaresService();


  res.json({

    success:true,

    data:routes

  });


 }catch(error:any){


  res.status(400).json({

    success:false,

    message:error.message

  });


 }

}