import { Router } from "express";

import {
  createPayPalOrderController,
  capturePayPalOrderController
} from "./paypal.controller";


const router =
  Router();



router.post(
  "/create",
  createPayPalOrderController
);



router.post(
  "/capture",
  capturePayPalOrderController
);



export default router;