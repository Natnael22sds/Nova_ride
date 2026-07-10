import { z } from "zod";

export const createVehicleSchema = z.object({
  make: z.string().min(2).max(50),

  model: z.string().min(1).max(50),

  year: z.number().int().min(2000).max(2100),

  color: z.string().min(2).max(30),

  plateNumber: z.string().min(3).max(20),

  vehicleType: z.enum([
    "SEDAN",
    "SUV",
    "HIGHLANDER",
    "VAN"
  ]),

  passengerCapacity: z.number().int().min(1),

  luggageCapacity: z.number().int().min(0)
});