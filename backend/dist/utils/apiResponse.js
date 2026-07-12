"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.successResponse = successResponse;
exports.errorResponse = errorResponse;
function successResponse(res, data, message = "Success") {
    return res.status(200).json({
        success: true,
        message,
        data
    });
}
function errorResponse(res, message, statusCode = 400) {
    return res.status(statusCode).json({
        success: false,
        message
    });
}
