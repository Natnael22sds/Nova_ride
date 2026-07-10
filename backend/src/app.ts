import bookingRoutes from "./routes/booking.routes";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import authRoutes from "./auth/auth.routes";
import driverRoutes from "./drivers/driver.routes";
import vehicleRoutes from "./vehicles/vehicle.routes";
import paymentRoutes from "./payments/payment.routes";

const app = express();

app.use(cors());

app.use(helmet());

app.use(express.json());

app.use(morgan("dev"));

app.get("/health", (_, res) => {
  res.status(200).json({
    success: true,
    message: "NovaRide API is running 🚖"
  });
});

app.use("/api/v1/auth", 
  authRoutes
);

app.use(
 "/api/v1/bookings",
 bookingRoutes
);

app.use(
  "/api/v1/drivers",
  driverRoutes
);

app.use(
  "/api/v1/vehicles",
  vehicleRoutes
);

app.use(
  "/api/v1/payments",
  paymentRoutes
);

export default app;