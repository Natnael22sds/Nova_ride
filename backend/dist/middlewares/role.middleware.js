"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeRoles = authorizeRoles;
const apiResponse_1 = require("../utils/apiResponse");
function authorizeRoles(...roles) {
    return (req, res, next) => {
        if (!req.user) {
            return (0, apiResponse_1.errorResponse)(res, "Unauthorized");
        }
        if (!roles.includes(req.user.role)) {
            return (0, apiResponse_1.errorResponse)(res, "Forbidden");
        }
        next();
    };
}
