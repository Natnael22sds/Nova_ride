import {
 Router
} from "express";


import {
 createRouteFareController,
 getRouteFaresController
} from "./routeFare.controller";



const router =
Router();



router.post(
 "/",
 createRouteFareController
);



router.get(
 "/",
 getRouteFaresController
);



export default router;