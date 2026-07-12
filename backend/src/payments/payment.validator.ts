import { z } from "zod";


export const createPaymentSchema = z.object({

  bookingId: z.string().uuid(),

  provider: z.enum([
    "STRIPE",
    "PAYPAL",
    "CASH"
  ])

});



export const markPaymentPaidSchema = z.object({

  transactionId: z.string().optional()

});



export const markPaymentFailedSchema = z.object({

  reason: z.string().optional()

});