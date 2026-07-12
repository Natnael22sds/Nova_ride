"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDispatcherDashboard = getDispatcherDashboard;
const client_1 = __importDefault(require("../prisma/client"));
async function getDispatcherDashboard() {
    const pendingBookings = await client_1.default.booking.findMany({
        where: {
            bookingStatus: "PENDING"
        },
        orderBy: {
            createdAt: "desc"
        }
    });
    const approvedBookings = await client_1.default.booking.findMany({
        where: {
            bookingStatus: "APPROVED"
        },
        orderBy: {
            createdAt: "desc"
        }
    });
    const assignedTrips = await client_1.default.booking.findMany({
        where: {
            bookingStatus: "DRIVER_ASSIGNED"
        },
        include: {
            driver: true,
            vehicle: true
        },
        orderBy: {
            createdAt: "desc"
        }
    });
    const availableDrivers = await client_1.default.driver.findMany({
        where: {
            status: "AVAILABLE"
        },
        orderBy: {
            createdAt: "desc"
        }
    });
    const availableVehicles = await client_1.default.vehicle.findMany({
        where: {
            status: "AVAILABLE"
        },
        orderBy: {
            createdAt: "desc"
        }
    });
    const busyDrivers = await client_1.default.driver.count({
        where: {
            status: "BUSY"
        }
    });
    const availableDriversCount = await client_1.default.driver.count({
        where: {
            status: "AVAILABLE"
        }
    });
    const busyVehicles = await client_1.default.vehicle.count({
        where: {
            status: "BUSY"
        }
    });
    const availableVehiclesCount = await client_1.default.vehicle.count({
        where: {
            status: "AVAILABLE"
        }
    });
    const pendingBookingsCount = await client_1.default.booking.count({
        where: {
            bookingStatus: "PENDING"
        }
    });
    const completedTrips = await client_1.default.booking.count({
        where: {
            bookingStatus: "COMPLETED"
        }
    });
    return {
        statistics: {
            pendingBookings: pendingBookingsCount,
            completedTrips,
            availableDrivers: availableDriversCount,
            busyDrivers,
            availableVehicles: availableVehiclesCount,
            busyVehicles
        },
        pendingBookings,
        approvedBookings,
        assignedTrips,
        availableDrivers,
        availableVehicles
    };
}
