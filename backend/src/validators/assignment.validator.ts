import { z } from "zod";

export const assignBookingSchema = z.object({
  driverId: z.string().uuid(),
  vehicleId: z.string().uuid()
});