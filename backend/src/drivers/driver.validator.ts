import { z } from "zod";

export const createDriverSchema = z.object({
  fullName: z.string().min(2).max(100),

  email: z.string().email(),

  phone: z.string().min(7).max(20),

  licenseNumber: z.string().min(3).max(50),
});