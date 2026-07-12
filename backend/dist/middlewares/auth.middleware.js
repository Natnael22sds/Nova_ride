"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const jwt_1 = require("../utils/jwt");
const apiResponse_1 = require("../utils/apiResponse");
function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return (0, apiResponse_1.errorResponse)(res, "Authorization token required");
        }
        const token = authHeader.split(" ")[1];
        if (!token) {
            return (0, apiResponse_1.errorResponse)(res, "Invalid authorization format");
        }
        const decoded = (0, jwt_1.verifyToken)(token);
        req.user = decoded;
        next();
    }
    catch (error) {
        return (0, apiResponse_1.errorResponse)(res, "Invalid or expired token");
    }
}
