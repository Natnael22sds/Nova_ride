import { Router } from "express";
import {
  createBookingController,
  getBookingsController,
  getBookingController,
  assignBookingController,
  approveBookingController,
  rejectBookingController,
  updateTripStatusController,
  markDriverArrivedController,
  markDriverEnRouteController,
  markPassengerPickedUpController,
  completeBookingController
} from "../controllers/booking.controller";

import { authMiddleware } from "../middlewares/auth.middleware";
import { authorizeRoles } from "../middlewares/role.middleware";
import {
 cancelBookingController
} from "../controllers//booking.controller";

const router = Router();

router.post(
 "/",
 createBookingController
);

router.get(
  "/",
  authMiddleware,
  getBookingsController
);

router.get(
  "/:id",
  getBookingController
);

router.patch(
  "/:id/approve",
  authMiddleware,
  approveBookingController
);

router.patch(
  "/:id/reject",
  authMiddleware,
  rejectBookingController
);

router.patch(
 "/:id/assign",
 authMiddleware,
 authorizeRoles("ADMIN", "DISPATCHER"),
 assignBookingController
);

router.patch(
 "/:id/status",
 authMiddleware,
 authorizeRoles("DRIVER"),
 updateTripStatusController
);

router.patch(
 "/:id/cancel",
 authMiddleware,
 authorizeRoles("ADMIN","DISPATCHER"),
 cancelBookingController
);

router.patch(
  "/:id/arrived",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER",
    "DRIVER"
  ),
  markDriverArrivedController
);

router.patch(
  "/:id/en-route",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER",
    "DRIVER"
  ),
  markDriverEnRouteController
);

router.patch(
  "/:id/picked-up",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER",
    "DRIVER"
  ),
  markPassengerPickedUpController
);

router.patch(
  "/:id/complete",
  authMiddleware,
  authorizeRoles(
    "ADMIN",
    "DISPATCHER",
    "DRIVER"
  ),
  completeBookingController
);

export default router;