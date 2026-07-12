"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAvailableDriversController = getAvailableDriversController;
exports.createDriverController = createDriverController;
exports.getDriversController = getDriversController;
const driver_service_1 = require("./driver.service");
const driver_validator_1 = require("./driver.validator");
const apiResponse_1 = require("../utils/apiResponse");
async function getAvailableDriversController(req, res) {
    try {
        const drivers = await (0, driver_service_1.getAvailableDriversService)();
        return (0, apiResponse_1.successResponse)(res, drivers);
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function createDriverController(req, res) {
    try {
        const data = driver_validator_1.createDriverSchema.parse(req.body);
        const driver = await (0, driver_service_1.createDriverService)(data);
        return (0, apiResponse_1.successResponse)(res, driver, "Driver created successfully");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function getDriversController(req, res) {
    try {
        const drivers = await (0, driver_service_1.getDriversService)();
        return (0, apiResponse_1.successResponse)(res, drivers);
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
