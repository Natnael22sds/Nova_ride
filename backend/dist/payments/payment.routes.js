"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const payment_controller_1 = require("./payment.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const role_middleware_1 = require("../middlewares/role.middleware");
const router = (0, express_1.Router)();
// Create payment
router.post("/", auth_middleware_1.authMiddleware, (0, role_middleware_1.authorizeRoles)("ADMIN", "DISPATCHER"), payment_controller_1.createPaymentController);
// All payments
router.get("/", auth_middleware_1.authMiddleware, (0, role_middleware_1.authorizeRoles)("ADMIN", "DISPATCHER"), payment_controller_1.getPaymentsController);
// Payment by id
router.get("/:id", auth_middleware_1.authMiddleware, (0, role_middleware_1.authorizeRoles)("ADMIN", "DISPATCHER"), payment_controller_1.getPaymentController);
// Payment for booking
router.get("/booking/:bookingId", auth_middleware_1.authMiddleware, (0, role_middleware_1.authorizeRoles)("ADMIN", "DISPATCHER"), payment_controller_1.getBookingPaymentController);
// Mark paid
router.patch("/:id/pay", auth_middleware_1.authMiddleware, (0, role_middleware_1.authorizeRoles)("ADMIN", "DISPATCHER"), payment_controller_1.markPaymentPaidController);
// Mark failed
router.patch("/:id/fail", auth_middleware_1.authMiddleware, (0, role_middleware_1.authorizeRoles)("ADMIN", "DISPATCHER"), payment_controller_1.markPaymentFailedController);
exports.default = router;
