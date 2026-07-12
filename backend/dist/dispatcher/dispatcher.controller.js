"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDispatcherDashboardController = getDispatcherDashboardController;
const dispatcher_service_1 = require("./dispatcher.service");
const apiResponse_1 = require("../utils/apiResponse");
async function getDispatcherDashboardController(req, res) {
    try {
        const dashboard = await (0, dispatcher_service_1.getDispatcherDashboardService)();
        return (0, apiResponse_1.successResponse)(res, dashboard);
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
