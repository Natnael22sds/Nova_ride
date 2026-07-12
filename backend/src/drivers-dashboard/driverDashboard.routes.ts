import { Router } from "express";

import {
  getDriverDashboardController
} from "./driverDashboard.controller";

import { authMiddleware } from "../middlewares/auth.middleware";
import { authorizeRoles } from "../middlewares/role.middleware";


const router = Router();


router.get(
  "/",
  authMiddleware,
  authorizeRoles("DRIVER"),
  getDriverDashboardController
);


export default router;