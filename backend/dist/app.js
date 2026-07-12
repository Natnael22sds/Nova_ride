"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const booking_routes_1 = __importDefault(require("./routes/booking.routes"));
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const auth_routes_1 = __importDefault(require("./auth/auth.routes"));
const driver_routes_1 = __importDefault(require("./drivers/driver.routes"));
const vehicle_routes_1 = __importDefault(require("./vehicles/vehicle.routes"));
const payment_routes_1 = __importDefault(require("./payments/payment.routes"));
const dispatcher_routes_1 = __importDefault(require("./dispatcher/dispatcher.routes"));
const driverDashboard_routes_1 = __importDefault(require("./drivers-dashboard/driverDashboard.routes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use((0, helmet_1.default)());
app.use(express_1.default.json());
app.use((0, morgan_1.default)("dev"));
app.get("/health", (_, res) => {
    res.status(200).json({
        success: true,
        message: "NovaRide API is running 🚖"
    });
});
// Authentication
app.use("/api/v1/auth", auth_routes_1.default);
// Booking management
app.use("/api/v1/bookings", booking_routes_1.default);
// Driver management
app.use("/api/v1/drivers", driver_routes_1.default);
// Vehicle management
app.use("/api/v1/vehicles", vehicle_routes_1.default);
// Payments
app.use("/api/v1/payments", payment_routes_1.default);
// Dispatcher dashboard
app.use("/api/v1/dispatcher", dispatcher_routes_1.default);
// Driver dashboard
app.use("/api/v1/driver", driverDashboard_routes_1.default);
app.use("/api/v1/driver/dashboard", driverDashboard_routes_1.default);
exports.default = app;
