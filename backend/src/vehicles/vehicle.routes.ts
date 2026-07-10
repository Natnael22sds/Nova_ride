import { Router } from "express";

import {
  createVehicleController,
  getVehiclesController,
  getAvailableVehiclesController
} from "./vehicle.controller";

import { authMiddleware } from "../middlewares/auth.middleware";
import { authorizeRoles } from "../middlewares/role.middleware";


const router = Router();

router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN"),
  createVehicleController
);

router.get(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN", "DISPATCHER"),
  getVehiclesController
);

router.get(
  "/available",
  authMiddleware,
  authorizeRoles("ADMIN", "DISPATCHER"),
  getAvailableVehiclesController
);

export default router;