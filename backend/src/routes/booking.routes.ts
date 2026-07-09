import { Router } from "express";
import {
  createBookingController,
  getBookingsController,
  getBookingController,
  approveBookingController,
  rejectBookingController
} from "../controllers/booking.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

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

export default router;