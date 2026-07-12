import { Router } from "express";

import {
  createPaymentController,
  getPaymentController,
  getBookingPaymentController,
  markPaymentPaidController,
  markPaymentFailedController,
  getPaymentsController
} from "./payment.controller";

import {
  authMiddleware
} from "../middlewares/auth.middleware";

import {
  authorizeRoles
} from "../middlewares/role.middleware";


const router = Router();


// Create payment
router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN","DISPATCHER"),
  createPaymentController
);


// All payments
router.get(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN","DISPATCHER"),
  getPaymentsController
);


// Payment by id
router.get(
  "/:id",
  authMiddleware,
  authorizeRoles("ADMIN","DISPATCHER"),
  getPaymentController
);


// Payment for booking
router.get(
  "/booking/:bookingId",
  authMiddleware,
  authorizeRoles("ADMIN","DISPATCHER"),
  getBookingPaymentController
);


// Mark paid
router.patch(
  "/:id/pay",
  authMiddleware,
  authorizeRoles("ADMIN","DISPATCHER"),
  markPaymentPaidController
);


// Mark failed
router.patch(
  "/:id/fail",
  authMiddleware,
  authorizeRoles("ADMIN","DISPATCHER"),
  markPaymentFailedController
);


export default router;