"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const dispatcher_controller_1 = require("./dispatcher.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const role_middleware_1 = require("../middlewares/role.middleware");
const router = (0, express_1.Router)();
router.get("/dashboard", auth_middleware_1.authMiddleware, (0, role_middleware_1.authorizeRoles)("ADMIN", "DISPATCHER"), dispatcher_controller_1.getDispatcherDashboardController);
exports.default = router;
