import { Router } from "express";


import {

  createVehicleController,

  getVehiclesController,

  getAvailableVehiclesController,

  getVehicleByIdController,

  updateVehicleController,

  updateVehicleStatusController

} from "./vehicle.controller";


import {
  authMiddleware
} from "../middlewares/auth.middleware";


import {
  authorizeRoles
} from "../middlewares/role.middleware";


const router = Router();




// Create vehicle

router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN"),
  createVehicleController
);




// Get all vehicles

router.get(
  "/",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  getVehiclesController
);




// Get available vehicles

router.get(
  "/available",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  getAvailableVehiclesController
);




// Get vehicle by id

router.get(
  "/:id",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  getVehicleByIdController
);




// Update vehicle

router.patch(
  "/:id",
  authMiddleware,
  authorizeRoles(
    "ADMIN"
  ),
  updateVehicleController
);




// Update vehicle status

router.patch(
  "/:id/status",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  updateVehicleStatusController
);



export default router;