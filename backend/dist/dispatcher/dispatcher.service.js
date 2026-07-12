"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDispatcherDashboardService = getDispatcherDashboardService;
const dispatcher_repository_1 = require("./dispatcher.repository");
async function getDispatcherDashboardService() {
    return (0, dispatcher_repository_1.getDispatcherDashboard)();
}
