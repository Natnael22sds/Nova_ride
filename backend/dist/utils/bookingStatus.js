"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.canTransition = canTransition;
const transitions = {
    PENDING: [
        "APPROVED",
        "REJECTED",
        "CANCELLED"
    ],
    APPROVED: [
        "WAITING_PAYMENT",
        "DRIVER_ASSIGNED",
        "CANCELLED"
    ],
    REJECTED: [],
    WAITING_PAYMENT: [
        "CONFIRMED",
        "CANCELLED"
    ],
    CONFIRMED: [
        "DRIVER_ASSIGNED",
        "CANCELLED"
    ],
    DRIVER_ASSIGNED: [
        "DRIVER_EN_ROUTE",
        "CANCELLED"
    ],
    DRIVER_EN_ROUTE: [
        "PASSENGER_PICKED_UP"
    ],
    PASSENGER_PICKED_UP: [
        "COMPLETED"
    ],
    COMPLETED: [],
    CANCELLED: []
};
function canTransition(current, next) {
    return transitions[current].includes(next);
}
