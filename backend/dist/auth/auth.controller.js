"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginController = loginController;
const auth_validator_1 = require("./auth.validator");
const auth_service_1 = require("./auth.service");
const apiResponse_1 = require("../utils/apiResponse");
async function loginController(req, res) {
    try {
        console.log(req.body);
        const data = auth_validator_1.loginSchema.parse(req.body);
        const result = await (0, auth_service_1.loginService)(data.email, data.password);
        return (0, apiResponse_1.successResponse)(res, result, "Login successful");
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, error.message);
    }
}
