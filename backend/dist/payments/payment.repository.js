"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPayment = createPayment;
exports.getPaymentByBookingId = getPaymentByBookingId;
exports.getPaymentById = getPaymentById;
exports.markPaymentPaid = markPaymentPaid;
exports.markPaymentFailed = markPaymentFailed;
exports.getPayments = getPayments;
const client_1 = __importDefault(require("../prisma/client"));
async function createPayment(data) {
    return client_1.default.payment.create({
        data: {
            bookingId: data.bookingId,
            provider: data.provider,
            amount: data.amount,
            status: "PENDING"
        }
    });
}
async function getPaymentByBookingId(bookingId) {
    return client_1.default.payment.findUnique({
        where: {
            bookingId
        },
        include: {
            booking: true
        }
    });
}
async function getPaymentById(id) {
    return client_1.default.payment.findUnique({
        where: {
            id
        },
        include: {
            booking: true
        }
    });
}
async function markPaymentPaid(paymentId, transactionId) {
    return client_1.default.$transaction(async (tx) => {
        const payment = await tx.payment.update({
            where: {
                id: paymentId
            },
            data: {
                status: "PAID",
                transactionId,
                paidAt: new Date()
            }
        });
        await tx.booking.update({
            where: {
                id: payment.bookingId
            },
            data: {
                paymentStatus: "PAID"
            }
        });
        return payment;
    });
}
async function markPaymentFailed(paymentId, reason) {
    return client_1.default.$transaction(async (tx) => {
        const payment = await tx.payment.update({
            where: {
                id: paymentId
            },
            data: {
                status: "FAILED",
                failureReason: reason
            }
        });
        await tx.booking.update({
            where: {
                id: payment.bookingId
            },
            data: {
                paymentStatus: "FAILED"
            }
        });
        return payment;
    });
}
async function getPayments() {
    return client_1.default.payment.findMany({
        include: {
            booking: true
        },
        orderBy: {
            createdAt: "desc"
        }
    });
}
