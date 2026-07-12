"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDriverDashboardService = getDriverDashboardService;
const driverDashboard_repository_1 = require("./driverDashboard.repository");
async function getDriverDashboardService(userId) {
    return (0, driverDashboard_repository_1.getDriverDashboard)(userId);
}
