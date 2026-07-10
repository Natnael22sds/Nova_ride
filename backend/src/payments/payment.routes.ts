import { Router } from "express";

import {
  createPaymentController,
  getPaymentsController,
  getPaymentController,
  payPaymentController
} from "./payment.controller";

import { authMiddleware } from "../middlewares/auth.middleware";
import { authorizeRoles } from "../middlewares/role.middleware";

const router = Router();

router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN", "DISPATCHER"),
  createPaymentController
);

router.get(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN", "DISPATCHER"),
  getPaymentsController
);

router.get(
  "/:id",
  authMiddleware,
  authorizeRoles("ADMIN", "DISPATCHER"),
  getPaymentController
);

router.patch(
  "/:id/pay",
  authMiddleware,
  authorizeRoles("ADMIN"),
  payPaymentController
);

export default router;