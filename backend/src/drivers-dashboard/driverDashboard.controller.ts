import { Request, Response } from "express";
import { getDriverDashboardService } from "./driverDashboard.service";
import {
  successResponse,
  errorResponse
} from "../utils/apiResponse";
import { AuthRequest } from "../middlewares/auth.middleware";

export async function getDriverDashboardController(
  req: AuthRequest,
  res: Response
) {
  try {

    const userId = req.user!.userId;

    const dashboard =
      await getDriverDashboardService(userId);

    return successResponse(
      res,
      dashboard
    );

  } catch (error: any) {

    return errorResponse(
      res,
      error.message
    );

  }
}