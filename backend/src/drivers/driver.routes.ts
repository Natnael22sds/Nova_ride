import { Router } from "express";

import {

  createDriverController,

  getDriversController,

  getAvailableDriversController,

  getDriverByIdController,

  updateDriverController,

  updateDriverStatusController

} from "./driver.controller";


import {
  authMiddleware
} from "../middlewares/auth.middleware";


import {
  authorizeRoles
} from "../middlewares/role.middleware";


const router = Router();



// Create driver

router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN"),
  createDriverController
);




// Get all drivers

router.get(
  "/",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  getDriversController
);




// Get available drivers

router.get(
  "/available",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  getAvailableDriversController
);




// Get driver by id

router.get(
  "/:id",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  getDriverByIdController
);




// Update driver information

router.patch(
  "/:id",
  authMiddleware,
  authorizeRoles(
    "ADMIN"
  ),
  updateDriverController
);




// Update driver status

router.patch(
  "/:id/status",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  updateDriverStatusController
);



export default router;