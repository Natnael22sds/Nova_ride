"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDriver = createDriver;
exports.getDrivers = getDrivers;
exports.getDriverById = getDriverById;
exports.updateDriverStatus = updateDriverStatus;
exports.getAvailableDrivers = getAvailableDrivers;
const client_1 = __importDefault(require("../prisma/client"));
const bcrypt_1 = __importDefault(require("bcrypt"));
async function createDriver(data) {
    return client_1.default.$transaction(async (tx) => {
        // Check existing user
        const existingUser = await tx.user.findUnique({
            where: {
                email: data.email
            }
        });
        if (existingUser) {
            throw new Error("Email already exists");
        }
        // Hash password
        const passwordHash = await bcrypt_1.default.hash(data.password, 10);
        // Create User account
        const user = await tx.user.create({
            data: {
                fullName: data.fullName,
                email: data.email,
                passwordHash,
                role: "DRIVER"
            }
        });
        // Create Driver profile
        const driver = await tx.driver.create({
            data: {
                userId: user.id,
                phone: data.phone,
                licenseNumber: data.licenseNumber
            },
            include: {
                user: true
            }
        });
        return driver;
    });
}
async function getDrivers() {
    return client_1.default.driver.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });
}
async function getDriverById(id) {
    return client_1.default.driver.findUnique({
        where: {
            id,
        },
    });
}
async function updateDriverStatus(id, status) {
    return client_1.default.driver.update({
        where: {
            id,
        },
        data: {
            status,
        },
    });
}
async function getAvailableDrivers() {
    return client_1.default.driver.findMany({
        where: {
            status: "AVAILABLE"
        },
        orderBy: {
            createdAt: "desc"
        }
    });
}
