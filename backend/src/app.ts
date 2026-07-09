import bookingRoutes from "./routes/booking.routes";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import authRoutes from "./auth/auth.routes";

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

export default app;