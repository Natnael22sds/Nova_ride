"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPaymentService = createPaymentService;
exports.getPaymentService = getPaymentService;
exports.getBookingPaymentService = getBookingPaymentService;
exports.payPaymentService = payPaymentService;
exports.failPaymentService = failPaymentService;
exports.getPaymentsService = getPaymentsService;
const payment_repository_1 = require("./payment.repository");
const client_1 = __importDefault(require("../prisma/client"));
async function createPaymentService(bookingId, provider) {
    // Check booking exists
    const booking = await client_1.default.booking.findUnique({
        where: {
            id: bookingId
        }
    });
    if (!booking) {
        throw new Error("Booking not found");
    }
    // Prevent duplicate payment
    const existingPayment = await (0, payment_repository_1.getPaymentByBookingId)(bookingId);
    if (existingPayment) {
        throw new Error("Payment already exists for this booking");
    }
    return (0, payment_repository_1.createPayment)({
        bookingId,
        provider,
        amount: booking.estimatedFare
    });
}
async function getPaymentService(id) {
    const payment = await (0, payment_repository_1.getPaymentById)(id);
    if (!payment) {
        throw new Error("Payment not found");
    }
    return payment;
}
async function getBookingPaymentService(bookingId) {
    const payment = await (0, payment_repository_1.getPaymentByBookingId)(bookingId);
    if (!payment) {
        throw new Error("Payment not found");
    }
    return payment;
}
async function payPaymentService(paymentId, transactionId) {
    const payment = await (0, payment_repository_1.getPaymentById)(paymentId);
    if (!payment) {
        throw new Error("Payment not found");
    }
    if (payment.status === "PAID") {
        throw new Error("Payment already completed");
    }
    return (0, payment_repository_1.markPaymentPaid)(paymentId, transactionId);
}
async function failPaymentService(paymentId, reason) {
    const payment = await (0, payment_repository_1.getPaymentById)(paymentId);
    if (!payment) {
        throw new Error("Payment not found");
    }
    return (0, payment_repository_1.markPaymentFailed)(paymentId, reason);
}
async function getPaymentsService() {
    return (0, payment_repository_1.getPayments)();
}
