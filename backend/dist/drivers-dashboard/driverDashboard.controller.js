"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDriverDashboardController = getDriverDashboardController;
const driverDashboard_service_1 = require("./driverDashboard.service");
const apiResponse_1 = require("../utils/apiResponse");
async function getDriverDashboardController(req, res) {
    try {
        const userId = req.user.userId;
        const dashboard = await (0, driverDashboard_service_1.getDriverDashboardService)(userId);
        return (0, apiResponse_1.successResponse)(res, dashboard);
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
