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
    .min(5, "Pickup address is required"),


  destinationAddress: z
    .string()
    .min(5, "Destination address is required"),


  pickupLatitude:
    z.number()
    .nullable()
    .optional(),


  pickupLongitude:
    z.number()
    .nullable()
    .optional(),


  destinationLatitude:
    z.number()
    .nullable()
    .optional(),


  destinationLongitude:
    z.number()
    .nullable()
    .optional(),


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