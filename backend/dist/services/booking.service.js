"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelBookingService = cancelBookingService;
exports.updateTripStatusService = updateTripStatusService;
exports.getBookingsService = getBookingsService;
exports.getBookingService = getBookingService;
exports.approveBookingService = approveBookingService;
exports.rejectBookingService = rejectBookingService;
exports.createBookingService = createBookingService;
exports.assignBookingService = assignBookingService;
const booking_repository_1 = require("../repositories/booking.repository");
const bookingReference_1 = require("../utils/bookingReference");
async function cancelBookingService(bookingId) {
    return (0, booking_repository_1.cancelBooking)(bookingId);
}
async function updateTripStatusService(bookingId, status) {
    return (0, booking_repository_1.updateTripStatus)(bookingId, status);
}
async function getBookingsService(options) {
    return (0, booking_repository_1.getAllBookings)(options);
}
async function getBookingService(id) {
    return (0, booking_repository_1.getBookingById)(id);
}
async function approveBookingService(id) {
    return (0, booking_repository_1.updateBookingStatus)(id, "APPROVED");
}
async function rejectBookingService(id) {
    return (0, booking_repository_1.updateBookingStatus)(id, "REJECTED");
}
async function createBookingService(data) {
    const bookingReference = (0, bookingReference_1.generateBookingReference)();
    const booking = await (0, booking_repository_1.createBooking)({
        bookingReference,
        ...data,
        pickupDateTime: new Date(data.pickupDateTime),
        paymentStatus: data.paymentOption === "ONLINE"
            ? "PENDING"
            : "PENDING",
        bookingStatus: "PENDING"
    });
    return booking;
}
async function assignBookingService(bookingId, driverId, vehicleId, approvedById) {
    return (0, booking_repository_1.assignBooking)(bookingId, driverId, vehicleId, approvedById);
}
