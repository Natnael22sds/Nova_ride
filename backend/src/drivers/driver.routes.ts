import { Router } from "express";

import {
  createDriverController,
  getDriversController,
} from "./driver.controller";

import { authMiddleware } from "../middlewares/auth.middleware";
import { authorizeRoles } from "../middlewares/role.middleware";

const router = Router();

router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN"),
  createDriverController
);

router.get(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN", "DISPATCHER"),
  getDriversController
);

export default router;