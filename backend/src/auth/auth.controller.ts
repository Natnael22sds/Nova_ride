import { Request, Response } from "express";
import { loginSchema } from "./auth.validator";
import { loginService } from "./auth.service";
import { successResponse, errorResponse } from "../utils/apiResponse";

export async function loginController(
  req: Request,
  res: Response
) {
  try {
    console.log(req.body);
    const data = loginSchema.parse(req.body);

    const result = await loginService(
      data.email,
      data.password
    );

    return successResponse(
      res,
      result,
      "Login successful"
    );
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
}