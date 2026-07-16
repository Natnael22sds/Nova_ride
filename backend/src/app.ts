import bookingRoutes from "./routes/booking.routes";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./auth/auth.routes";
import driverRoutes from "./drivers/driver.routes";
import vehicleRoutes from "./vehicles/vehicle.routes";
import paymentRoutes from "./payments/payment.routes";
import dispatcherRoutes from "./dispatcher/dispatcher.routes";
import driverDashboardRoutes from "./drivers-dashboard/driverDashboard.routes";
import stripeRoutes from "./payments/stripe.routes";
import { stripeWebhookHandler } from "./payments/stripe.webhook";
import paypalRoutes from "./payments/paypal.routes";
import completeTripRoutes from "./drivers/completeTrip.route";
import routeFareRoutes from "./modules/routeFare/routeFare.routes";


const app = express();



app.use(cors());

app.use(helmet());


// =================================
// Stripe webhook
// MUST be before express.json()
// =================================

app.post(
  "/api/v1/payments/stripe/webhook",
  express.raw({
    type: "application/json"
  }),
  stripeWebhookHandler
);



// =================================
// Normal JSON middleware
// =================================

app.use(express.json());

app.use(morgan("dev"));




// =================================
// Health Check
// =================================

app.get("/health", (_, res) => {

  res.status(200).json({

    success: true,

    message:
      "NovaRide API is running 🚖"

  });

});




// =================================
// Stripe routes
// =================================

app.use(
  "/api/v1/payments",
  stripeRoutes
);

// Complete trip route through token

app.use(
 "/api/v1/bookings/complete",
 completeTripRoutes
);




// =================================
// PayPal routes
// =================================

app.use(
  "/api/v1/payments/paypal",
  paypalRoutes
);




// =================================
// Authentication
// =================================

app.use(
  "/api/v1/auth",
  authRoutes
);




// =================================
// Booking management
// =================================

app.use(
  "/api/v1/bookings",
  bookingRoutes
);




// =================================
// Driver management
// =================================

app.use(
  "/api/v1/drivers",
  driverRoutes
);




// =================================
// Vehicle management
// =================================

app.use(
  "/api/v1/vehicles",
  vehicleRoutes
);




// =================================
// Payment management
// =================================

app.use(
  "/api/v1/payments",
  paymentRoutes
);




// =================================
// Dispatcher dashboard
// =================================

app.use(
  "/api/v1/dispatcher",
  dispatcherRoutes
);




// =================================
// Driver dashboard
// =================================
app.use(
  "/api/v1/driver/dashboard",
  driverDashboardRoutes
);




// =================================
// Route Fare management
// =================================

app.use(
  "/api/v1/route-fares",
  routeFareRoutes
);



export default app;