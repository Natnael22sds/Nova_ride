import { z } from "zod";

export const createBookingSchema = z.object({

  customerName: z
    .string()
    .min(2, "Name is required"),

  customerEmail: z
    .string()
    .email("Invalid email"),

  customerPhone: z
    .string()
    .min(8, "Phone number is required"),

  pickupAddress: z
    .string()
    .min(3),

  destinationAddress: z
    .string()
    .min(3),

  pickupDateTime: z
    .string(),

  passengers: z
    .number()
    .min(1),

  luggage: z
    .number()
    .optional(),

  flightNumber: z
    .string()
    .optional(),

  notes: z
    .string()
    .optional(),

  estimatedFare: z
    .number(),

  paymentOption: z.enum([
    "ONLINE",
    "PAY_IN_CAR"
  ])

});