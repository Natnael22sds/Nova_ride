import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { errorResponse } from "../utils/apiResponse";

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: "ADMIN" | "DISPATCHER";
  };
}


export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {

  try {

    const authHeader = req.headers.authorization;


    if (!authHeader) {
      return errorResponse(
        res,
        "Authorization token required"
      );
    }


    const token = authHeader.split(" ")[1];


    if (!token) {
      return errorResponse(
        res,
        "Invalid authorization format"
      );
    }


    const decoded = verifyToken(token);


    req.user = decoded;


    next();


  } catch(error:any){

    return errorResponse(
      res,
      "Invalid or expired token"
    );

  }

}