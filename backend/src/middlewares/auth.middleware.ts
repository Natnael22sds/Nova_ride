import {
  Request,
  Response,
  NextFunction
} from "express";

import {
  verifyToken
} from "../utils/jwt";

import {
  UserRole
} from "@prisma/client";


export interface AuthRequest extends Request {

  user?: {

    userId:string;

    role:UserRole;

  };

}



export function authMiddleware(
  req:AuthRequest,
  res:Response,
  next:NextFunction
){

  try{


    const authHeader =
      req.headers.authorization;



    if(!authHeader){

      return res.status(401).json({

        message:
        "No authorization token"

      });

    }



    const token =
      authHeader.split(" ")[1];



    if(!token){

      return res.status(401).json({

        message:
        "Invalid authorization format"

      });

    }



    const decoded =
      verifyToken(token);



    req.user =
      decoded;



    next();



  }catch(error){

    return res.status(401).json({

      message:
      "Invalid token"

    });

  }

}