"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBookingSchema = void 0;
const zod_1 = require("zod");
exports.createBookingSchema = zod_1.z.object({
    customerName: zod_1.z
        .string()
        .min(2, "Name is required"),
    customerEmail: zod_1.z
        .string()
        .email("Invalid email"),
    customerPhone: zod_1.z
        .string()
        .min(8, "Phone number is required"),
    pickupAddress: zod_1.z
        .string()
        .min(3),
    destinationAddress: zod_1.z
        .string()
        .min(3),
    pickupDateTime: zod_1.z
        .string(),
    passengers: zod_1.z
        .number()
        .min(1),
    luggage: zod_1.z
        .number()
        .optional(),
    flightNumber: zod_1.z
        .string()
        .optional(),
    notes: zod_1.z
        .string()
        .optional(),
    estimatedFare: zod_1.z
        .number(),
    paymentOption: zod_1.z.enum([
        "ONLINE",
        "PAY_IN_CAR"
    ])
});
