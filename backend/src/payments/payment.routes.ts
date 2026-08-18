import { Router } from "express";

import {
  createPaymentController,
  getPaymentController,
  getBookingPaymentController,
  markPaymentPaidController,
  markPaymentFailedController,
  getPaymentsController,
  refundPaymentController,
  completeCashPaymentController,
  getRefundedPaymentsController,
  createStripeCheckoutSessionController,
  getCheckoutPaymentInfoController,

} from "./payment.controller";

import {
  authMiddleware
} from "../middlewares/auth.middleware";

import {
  authorizeRoles
} from "../middlewares/role.middleware";



const router = Router();


// =================================
// Create payment
// =================================

router.post(
  "/",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  createPaymentController
);

// =================================
// Public checkout information
// =================================
//
// Customer does not need an account.
// Only safe payment information is returned.
//

router.get(
  "/checkout/:bookingId",
  getCheckoutPaymentInfoController
);

// =================================
// Stripe Checkout
// Customer payment + optional tip
// =================================
//
// IMPORTANT:
// No authentication here.
// Customers receive this link by email
// and do not need an account.
//

router.post(
  "/stripe/checkout/:bookingId",
  createStripeCheckoutSessionController
);


// =================================
// Refund payment
// =================================

router.post(
  "/:bookingId/refund",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  refundPaymentController
);


// =================================
// Refunded payments
// =================================

router.get(
  "/refunds",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  getRefundedPaymentsController
);


// =================================
// All payments
// =================================

router.get(
  "/",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  getPaymentsController
);


// =================================
// Payment by ID
// =================================

router.get(
  "/:id",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  getPaymentController
);


// =================================
// Payment for booking
// =================================

router.get(
  "/booking/:bookingId",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  getBookingPaymentController
);


// =================================
// Mark payment paid
// =================================

router.patch(
  "/:id/pay",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  markPaymentPaidController
);


// =================================
// Mark payment failed
// =================================

router.patch(
  "/:id/fail",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER"
  ),
  markPaymentFailedController
);


// =================================
// Complete cash payment
// =================================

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