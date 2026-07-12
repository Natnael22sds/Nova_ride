"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDriverDashboard = getDriverDashboard;
const client_1 = __importDefault(require("../prisma/client"));
async function getDriverDashboard(userId) {
    // Find the driver account belonging to the logged-in user
    const driver = await client_1.default.driver.findUnique({
        where: {
            userId
        }
    });
    if (!driver) {
        throw new Error("Driver not found");
    }
    const currentTrip = await client_1.default.booking.findFirst({
        where: {
            driverId: driver.id,
            bookingStatus: {
                in: [
                    "DRIVER_ASSIGNED",
                    "DRIVER_EN_ROUTE",
                    "PASSENGER_PICKED_UP"
                ]
            }
        },
        include: {
            vehicle: true
        },
        orderBy: {
            pickupDateTime: "asc"
        }
    });
    const completedTrips = await client_1.default.booking.count({
        where: {
            driverId: driver.id,
            bookingStatus: "COMPLETED"
        }
    });
    return {
        driver: {
            id: driver.id,
            status: driver.status
        },
        currentTrip,
        completedTrips
    };
}
