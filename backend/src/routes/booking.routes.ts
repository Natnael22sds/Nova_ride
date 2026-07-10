import { Router } from "express";
import {
  createBookingController,
  getBookingsController,
  getBookingController,
  assignBookingController,
  approveBookingController,
  rejectBookingController
} from "../controllers/booking.controller";

import { authMiddleware } from "../middlewares/auth.middleware";
import { authorizeRoles } from "../middlewares/role.middleware";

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

export default router;