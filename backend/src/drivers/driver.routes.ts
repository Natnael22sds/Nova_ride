import { Router } from "express";

import {
  createDriverController,
  getDriversController,
   getAvailableDriversController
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

router.get(
 "/available",
 authMiddleware,
 authorizeRoles("ADMIN", "DISPATCHER"),
 getAvailableDriversController
);


export default router;