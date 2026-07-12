"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPaymentController = createPaymentController;
exports.getPaymentController = getPaymentController;
exports.getBookingPaymentController = getBookingPaymentController;
exports.markPaymentPaidController = markPaymentPaidController;
exports.markPaymentFailedController = markPaymentFailedController;
exports.getPaymentsController = getPaymentsController;
const payment_validator_1 = require("./payment.validator");
const payment_service_1 = require("./payment.service");
const apiResponse_1 = require("../utils/apiResponse");
async function createPaymentController(req, res) {
    try {
        const { bookingId, provider } = payment_validator_1.createPaymentSchema.parse(req.body);
        const payment = await (0, payment_service_1.createPaymentService)(bookingId, provider);
        return (0, apiResponse_1.successResponse)(res, payment, "Payment created successfully");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function getPaymentController(req, res) {
    try {
        const payment = await (0, payment_service_1.getPaymentService)(String(req.params.id));
        return (0, apiResponse_1.successResponse)(res, payment);
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function getBookingPaymentController(req, res) {
    try {
        const payment = await (0, payment_service_1.getBookingPaymentService)(String(req.params.bookingId));
        return (0, apiResponse_1.successResponse)(res, payment);
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function markPaymentPaidController(req, res) {
    try {
        const { transactionId } = payment_validator_1.markPaymentPaidSchema.parse(req.body);
        const payment = await (0, payment_service_1.payPaymentService)(String(req.params.id), transactionId);
        return (0, apiResponse_1.successResponse)(res, payment, "Payment completed successfully");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function markPaymentFailedController(req, res) {
    try {
        const { reason } = payment_validator_1.markPaymentFailedSchema.parse(req.body);
        const payment = await (0, payment_service_1.failPaymentService)(String(req.params.id), reason);
        return (0, apiResponse_1.successResponse)(res, payment, "Payment failed");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function getPaymentsController(req, res) {
    try {
        const payments = await (0, payment_service_1.getPaymentsService)();
        return (0, apiResponse_1.successResponse)(res, payments);
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
