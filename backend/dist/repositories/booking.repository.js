"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllBookings = getAllBookings;
exports.getBookingById = getBookingById;
exports.createBooking = createBooking;
exports.cancelBooking = cancelBooking;
exports.updateBookingStatus = updateBookingStatus;
exports.updateTripStatus = updateTripStatus;
exports.assignBooking = assignBooking;
const client_1 = __importDefault(require("../prisma/client"));
const bookingStatus_1 = require("../utils/bookingStatus");
async function validateTransition(tx, bookingId, nextStatus) {
    const booking = await tx.booking.findUnique({
        where: {
            id: bookingId
        }
    });
    if (!booking) {
        throw new Error("Booking not found");
    }
    if (!(0, bookingStatus_1.canTransition)(booking.bookingStatus, nextStatus)) {
        throw new Error(`Cannot change booking from ${booking.bookingStatus} to ${nextStatus}`);
    }
    return booking;
}
async function getAllBookings(options) {
    const { page, limit, status, paymentStatus, customerName, bookingReference, sortBy = "createdAt", order = "desc" } = options;
    const skip = (page - 1) * limit;
    const where = {};
    if (status) {
        where.bookingStatus = status;
    }
    if (paymentStatus) {
        where.paymentStatus = paymentStatus;
    }
    if (customerName) {
        where.customerName = {
            contains: customerName,
            mode: "insensitive"
        };
    }
    if (bookingReference) {
        where.bookingReference = {
            contains: bookingReference,
            mode: "insensitive"
        };
    }
    const bookings = await client_1.default.booking.findMany({
        where,
        include: {
            driver: true,
            vehicle: true
        },
        orderBy: {
            [sortBy]: order
        },
        skip,
        take: limit
    });
    const totalItems = await client_1.default.booking.count({
        where
    });
    return {
        bookings,
        totalItems
    };
}
async function getBookingById(id) {
    const booking = await client_1.default.booking.findUnique({
        where: {
            id
        },
        include: {
            driver: true,
            vehicle: true
        }
    });
    if (!booking) {
        throw new Error("Booking not found");
    }
    return booking;
}
async function createBooking(data) {
    return client_1.default.booking.create({
        data
    });
}
async function cancelBooking(bookingId) {
    return client_1.default.$transaction(async (tx) => {
        const booking = await validateTransition(tx, bookingId, "CANCELLED");
        const pickupTime = new Date(booking.pickupDateTime);
        const now = new Date();
        const difference = pickupTime.getTime() - now.getTime();
        const oneHour = 60 * 60 * 1000;
        if (difference < oneHour) {
            throw new Error("Cancellation must be made at least 1 hour before pickup");
        }
        await tx.booking.update({
            where: {
                id: bookingId
            },
            data: {
                bookingStatus: "CANCELLED",
                cancelledAt: new Date()
            }
        });
        if (booking.driverId) {
            await tx.driver.update({
                where: {
                    id: booking.driverId
                },
                data: {
                    status: "AVAILABLE"
                }
            });
        }
        if (booking.vehicleId) {
            await tx.vehicle.update({
                where: {
                    id: booking.vehicleId
                },
                data: {
                    status: "AVAILABLE",
                    driverId: null
                }
            });
        }
        return tx.booking.findUnique({
            where: {
                id: bookingId
            },
            include: {
                driver: true,
                vehicle: true
            }
        });
    });
}
async function updateBookingStatus(id, status) {
    return client_1.default.$transaction(async (tx) => {
        await validateTransition(tx, id, status);
        return tx.booking.update({
            where: {
                id
            },
            data: {
                bookingStatus: status
            }
        });
    });
}
async function updateTripStatus(bookingId, status) {
    return client_1.default.$transaction(async (tx) => {
        const booking = await validateTransition(tx, bookingId, status);
        await tx.booking.update({
            where: {
                id: bookingId
            },
            data: {
                bookingStatus: status,
                ...(status === "PASSENGER_PICKED_UP" && {
                    pickedUpAt: new Date()
                }),
                ...(status === "COMPLETED" && {
                    completedAt: new Date()
                })
            }
        });
        // Free driver and vehicle after completing trip
        if (status === "COMPLETED") {
            if (booking.driverId) {
                await tx.driver.update({
                    where: {
                        id: booking.driverId
                    },
                    data: {
                        status: "AVAILABLE"
                    }
                });
            }
            if (booking.vehicleId) {
                await tx.vehicle.update({
                    where: {
                        id: booking.vehicleId
                    },
                    data: {
                        status: "AVAILABLE",
                        driverId: null
                    }
                });
            }
        }
        return tx.booking.findUnique({
            where: {
                id: bookingId
            },
            include: {
                driver: true,
                vehicle: true
            }
        });
    });
}
async function assignBooking(bookingId, driverId, vehicleId, approvedById) {
    return client_1.default.$transaction(async (tx) => {
        // 1. Get booking
        const booking = await tx.booking.findUnique({
            where: {
                id: bookingId
            }
        });
        if (!booking) {
            throw new Error("Booking not found");
        }
        // 2. Prevent invalid assignments
        if (booking.bookingStatus === "COMPLETED" ||
            booking.bookingStatus === "CANCELLED") {
            throw new Error("Completed or cancelled bookings cannot be assigned");
        }
        // 3. Check driver
        const driver = await tx.driver.findUnique({
            where: {
                id: driverId
            }
        });
        if (!driver) {
            throw new Error("Driver not found");
        }
        if (driver.status !== "AVAILABLE") {
            throw new Error("Driver is currently unavailable");
        }
        // 4. Check vehicle
        const vehicle = await tx.vehicle.findUnique({
            where: {
                id: vehicleId
            }
        });
        if (!vehicle) {
            throw new Error("Vehicle not found");
        }
        if (vehicle.status !== "AVAILABLE") {
            throw new Error("Vehicle is currently unavailable");
        }
        // 5. Assign booking
        await tx.booking.update({
            where: {
                id: bookingId
            },
            data: {
                driverId,
                vehicleId,
                approvedById,
                approvedAt: new Date(),
                bookingStatus: "DRIVER_ASSIGNED"
            }
        });
        // 6. Make driver busy
        await tx.driver.update({
            where: {
                id: driverId
            },
            data: {
                status: "BUSY"
            }
        });
        // 7. Make vehicle busy
        await tx.vehicle.update({
            where: {
                id: vehicleId
            },
            data: {
                status: "BUSY",
                driverId: driverId
            }
        });
        // 8. Return updated booking
        return tx.booking.findUnique({
            where: {
                id: bookingId
            },
            include: {
                driver: true,
                vehicle: true
            }
        });
    });
}
