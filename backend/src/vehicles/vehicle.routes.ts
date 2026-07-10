import { Router } from "express";

import {
  createVehicleController,
  getVehiclesController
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

export default router;