"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAvailableVehiclesController = getAvailableVehiclesController;
exports.createVehicleController = createVehicleController;
exports.getVehiclesController = getVehiclesController;
const vehicle_service_1 = require("./vehicle.service");
const vehicle_validator_1 = require("./vehicle.validator");
const apiResponse_1 = require("../utils/apiResponse");
const vehicle_service_2 = require("./vehicle.service");
async function getAvailableVehiclesController(req, res) {
    try {
        const vehicles = await (0, vehicle_service_2.getAvailableVehiclesService)();
        return (0, apiResponse_1.successResponse)(res, vehicles);
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function createVehicleController(req, res) {
    try {
        const data = vehicle_validator_1.createVehicleSchema.parse(req.body);
        const vehicle = await (0, vehicle_service_1.createVehicleService)(data);
        return (0, apiResponse_1.successResponse)(res, vehicle, "Vehicle created successfully");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
async function getVehiclesController(req, res) {
    try {
        const vehicles = await (0, vehicle_service_1.getVehiclesService)();
        return (0, apiResponse_1.successResponse)(res, vehicles);
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
