import { Router } from "express";

import {
  createPaymentController,
  getPaymentController,
  getBookingPaymentController,
  markPaymentPaidController,
  markPaymentFailedController,
  getPaymentsController,
  refundPaymentController
} from "./payment.controller";

import {
  authMiddleware
} from "../middlewares/auth.middleware";

import {
  authorizeRoles
} from "../middlewares/role.middleware";

import {
  completeCashPaymentController,
  getRefundedPaymentsController
} from "./payment.controller";

import { stripeWebhookHandler } from "./stripe.webhook";


const router = Router();


// Create payment
router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN","DISPATCHER"),
  createPaymentController
);

router.post(
 "/stripe/webhook",
 stripeWebhookHandler
);


// Refund payment
router.post(
  "/:bookingId/refund",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  refundPaymentController
);

router.get(
  "/refunds",
  authMiddleware,
  authorizeRoles("ADMIN","DISPATCHER"),
  getRefundedPaymentsController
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

router.patch(
 "/cash/:bookingId/complete",
 authMiddleware,
 authorizeRoles(
   "ADMIN",
   "DISPATCHER",
   "DRIVER"
 ),
 completeCashPaymentController
);


export default router;