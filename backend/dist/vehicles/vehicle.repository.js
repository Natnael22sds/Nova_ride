"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createVehicle = createVehicle;
exports.getVehicles = getVehicles;
exports.getVehicleById = getVehicleById;
exports.assignDriver = assignDriver;
exports.getAvailableVehicles = getAvailableVehicles;
const client_1 = __importDefault(require("../prisma/client"));
function createVehicle(data) {
    return client_1.default.vehicle.create({
        data
    });
}
function getVehicles() {
    return client_1.default.vehicle.findMany({
        include: {
            driver: true
        },
        orderBy: {
            createdAt: "desc"
        }
    });
}
function getVehicleById(id) {
    return client_1.default.vehicle.findUnique({
        where: {
            id
        },
        include: {
            driver: true
        }
    });
}
function assignDriver(vehicleId, driverId) {
    return client_1.default.vehicle.update({
        where: {
            id: vehicleId
        },
        data: {
            driverId
        }
    });
}
async function getAvailableVehicles() {
    return client_1.default.vehicle.findMany({
        where: {
            status: "AVAILABLE"
        },
        orderBy: {
            createdAt: "desc"
        }
    });
}
