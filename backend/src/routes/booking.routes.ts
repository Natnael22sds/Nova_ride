import { Router } from "express";
import {
  createBookingController,
  getBookingsController,
  getBookingController,
  assignBookingController,
  approveBookingController,
  rejectBookingController,
  updateTripStatusController
} from "../controllers/booking.controller";

import { authMiddleware } from "../middlewares/auth.middleware";
import { authorizeRoles } from "../middlewares/role.middleware";
import {
 cancelBookingController
} from "../controllers//booking.controller";

const router = Router();

router.post(
  "/",
  createBookingController
);

router.post(
 "/",
 createBookingController
);

router.get(
  "/",
  authMiddleware,
  getBookingsController
);

router.get(
  "/:id",
  getBookingController
);

router.patch(
  "/:id/approve",
  authMiddleware,
  approveBookingController
);

router.patch(
  "/:id/reject",
  authMiddleware,
  rejectBookingController
);

router.patch(
 "/:id/assign",
 authMiddleware,
 authorizeRoles("ADMIN", "DISPATCHER"),
 assignBookingController
);

router.patch(
 "/:id/status",
 authMiddleware,
 authorizeRoles("ADMIN", "DISPATCHER"),
 updateTripStatusController
);

router.patch(
 "/:id/cancel",
 authMiddleware,
 authorizeRoles("ADMIN","DISPATCHER"),
 cancelBookingController
);

export default router;