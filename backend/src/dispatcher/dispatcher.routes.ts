import {
 Router
} from "express";


import {
 getDispatcherDashboardController
} from "./dispatcher.controller";


import {
 authMiddleware
} from "../middlewares/auth.middleware";


import {
 authorizeRoles
} from "../middlewares/role.middleware";



const router = Router();



router.get(
 "/dashboard",
 authMiddleware,
 authorizeRoles(
   "ADMIN",
   "DISPATCHER"
 ),
 getDispatcherDashboardController
);



export default router;