import { z } from "zod";


export const createVehicleSchema =
z.object({

  make:
    z.string()
    .min(2),


  model:
    z.string()
    .min(1),


  year:
    z.number()
    .int()
    .min(2000),


  color:
    z.string()
    .min(2),


  plateNumber:
    z.string()
    .min(3),


  vehicleType:
    z.enum([

      "SEDAN",

      "SUV",

      "HIGHLANDER",

      "VAN"

    ]),


  passengerCapacity:
    z.number()
    .int()
    .positive(),


  luggageCapacity:
    z.number()
    .int()
    .nonnegative()

});




export const updateVehicleSchema =
z.object({

  make:
    z.string()
    .optional(),


  model:
    z.string()
    .optional(),


  year:
    z.number()
    .int()
    .optional(),


  color:
    z.string()
    .optional(),


  plateNumber:
    z.string()
    .optional(),


  passengerCapacity:
    z.number()
    .int()
    .optional(),


  luggageCapacity:
    z.number()
    .int()
    .optional()

});





export const updateVehicleStatusSchema =
z.object({

  status:

    z.enum([

      "AVAILABLE",

      "BUSY",

      "MAINTENANCE",

      "OFFLINE"

    ])

});