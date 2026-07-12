"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAvailableDriversService = getAvailableDriversService;
exports.createDriverService = createDriverService;
exports.getDriversService = getDriversService;
exports.getDriverService = getDriverService;
exports.updateDriverStatusService = updateDriverStatusService;
const driver_repository_1 = require("./driver.repository");
async function getAvailableDriversService() {
    return (0, driver_repository_1.getAvailableDrivers)();
}
async function createDriverService(data) {
    return (0, driver_repository_1.createDriver)(data);
}
function getDriversService() {
    return (0, driver_repository_1.getDrivers)();
}
function getDriverService(id) {
    return (0, driver_repository_1.getDriverById)(id);
}
function updateDriverStatusService(id, status) {
    return (0, driver_repository_1.updateDriverStatus)(id, status);
}
