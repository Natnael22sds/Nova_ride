"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDriverSchema = void 0;
const zod_1 = require("zod");
exports.createDriverSchema = zod_1.z.object({
    fullName: zod_1.z.string(),
    email: zod_1.z.string().email(),
    password: zod_1.z.string()
        .min(6),
    phone: zod_1.z.string(),
    licenseNumber: zod_1.z.string()
});
