"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.markPaymentFailedSchema = exports.markPaymentPaidSchema = exports.createPaymentSchema = void 0;
const zod_1 = require("zod");
exports.createPaymentSchema = zod_1.z.object({
    bookingId: zod_1.z.string().uuid(),
    provider: zod_1.z.enum([
        "STRIPE",
        "PAYPAL",
        "CASH"
    ])
});
exports.markPaymentPaidSchema = zod_1.z.object({
    transactionId: zod_1.z.string().optional()
});
exports.markPaymentFailedSchema = zod_1.z.object({
    reason: zod_1.z.string().optional()
});
