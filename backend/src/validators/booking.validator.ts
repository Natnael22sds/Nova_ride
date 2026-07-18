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


  routeFareId:
    z.string().uuid(),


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
    .number()
    .optional(),



  // Customer preferred vehicle type

  preferredVehicleType:
    z.enum([
      "SEDAN",
      "SUV",
      "HIGHLANDER",
      "VAN"
    ])
    .optional(),



  paymentOption: z.enum([
    "PAY_IN_CAR",
    "CARD",
    "PAYPAL"
  ])


});