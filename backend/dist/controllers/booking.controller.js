"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelBookingController = cancelBookingController;
exports.updateTripStatusController = updateTripStatusController;
exports.getBookingsController = getBookingsController;
exports.getBookingController = getBookingController;
exports.approveBookingController = approveBookingController;
exports.rejectBookingController = rejectBookingController;
exports.createBookingController = createBookingController;
exports.assignBookingController = assignBookingController;
const booking_service_1 = require("../services/booking.service");
const booking_validator_1 = require("../validators/booking.validator");
const apiResponse_1 = require("../utils/apiResponse");
async function cancelBookingController(req, res) {
    try {
        const booking = await (0, booking_service_1.cancelBookingService)(String(req.params.id));
        return (0, apiResponse_1.successResponse)(res, booking, "Booking cancelled successfully");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function updateTripStatusController(req, res) {
    try {
        const booking = await (0, booking_service_1.updateTripStatusService)(String(req.params.id), req.body.status);
        return (0, apiResponse_1.successResponse)(res, booking, "Trip status updated successfully");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function getBookingsController(req, res) {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const status = req.query.status;
        const paymentStatus = req.query.paymentStatus;
        const customerName = req.query.customerName;
        const bookingReference = req.query.bookingReference;
        const sortBy = req.query.sortBy;
        const order = req.query.order || "desc";
        const result = await (0, booking_service_1.getBookingsService)({
            page,
            limit,
            status,
            paymentStatus,
            customerName,
            bookingReference,
            sortBy,
            order
        });
        return (0, apiResponse_1.successResponse)(res, {
            bookings: result.bookings,
            pagination: {
                page,
                limit,
                totalItems: result.totalItems,
                totalPages: Math.ceil(result.totalItems / limit),
                hasNext: page * limit < result.totalItems,
                hasPrevious: page > 1
            }
        });
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function getBookingController(req, res) {
    try {
        const booking = await (0, booking_service_1.getBookingService)(String(req.params.id));
        return (0, apiResponse_1.successResponse)(res, booking);
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function approveBookingController(req, res) {
    try {
        const booking = await (0, booking_service_1.approveBookingService)(String(req.params.id));
        return (0, apiResponse_1.successResponse)(res, booking, "Booking approved");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function rejectBookingController(req, res) {
    try {
        const booking = await (0, booking_service_1.rejectBookingService)(String(req.params.id));
        return (0, apiResponse_1.successResponse)(res, booking, "Booking rejected");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function createBookingController(req, res) {
    try {
        const validatedData = booking_validator_1.createBookingSchema.parse(req.body);
        const booking = await (0, booking_service_1.createBookingService)(validatedData);
        return (0, apiResponse_1.successResponse)(res, booking, "Booking created successfully");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function assignBookingController(req, res) {
    try {
        const { driverId, vehicleId } = req.body;
        const approvedById = req.user.userId;
        const booking = await (0, booking_service_1.assignBookingService)(String(req.params.id), driverId, vehicleId, approvedById);
        return (0, apiResponse_1.successResponse)(res, booking, "Booking assigned successfully");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
