import { Router } from "express";

import {
 completeTripController
} from "./completeTrip.controller";


const router = Router();



router.get(
 "/:token",
 completeTripController
);



export default router;