"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createVehicleSchema = void 0;
const zod_1 = require("zod");
exports.createVehicleSchema = zod_1.z.object({
    make: zod_1.z.string().min(2).max(50),
    model: zod_1.z.string().min(1).max(50),
    year: zod_1.z.number().int().min(2000).max(2100),
    color: zod_1.z.string().min(2).max(30),
    plateNumber: zod_1.z.string().min(3).max(20),
    vehicleType: zod_1.z.enum([
        "SEDAN",
        "SUV",
        "HIGHLANDER",
        "VAN"
    ]),
    passengerCapacity: zod_1.z.number().int().min(1),
    luggageCapacity: zod_1.z.number().int().min(0)
});
