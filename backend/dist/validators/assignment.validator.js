"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assignBookingSchema = void 0;
const zod_1 = require("zod");
exports.assignBookingSchema = zod_1.z.object({
    driverId: zod_1.z.string().uuid(),
    vehicleId: zod_1.z.string().uuid()
});
