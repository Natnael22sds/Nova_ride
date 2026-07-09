import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware";
import { errorResponse } from "../utils/apiResponse";


export function authorizeRoles(
  ...roles: ("ADMIN" | "DISPATCHER")[]
) {

  return (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) => {


    if (!req.user) {
      return errorResponse(
        res,
        "Unauthorized"
      );
    }


    if (!roles.includes(req.user.role)) {
      return errorResponse(
        res,
        "Access denied"
      );
    }


    next();

  };

}