import { z } from "zod";


// Create driver validation

export const createDriverSchema =
z.object({

  fullName:
    z.string()
    .min(2, "Full name must contain at least 2 characters"),


  email:
    z.string()
    .email("Invalid email address"),


  password:
    z.string()
    .min(6, "Password must contain at least 6 characters"),


  phone:
    z.string()
    .min(8, "Phone number is too short"),


  licenseNumber:
    z.string()
    .min(3, "License number is required")

});




// Update driver validation

export const updateDriverSchema =
z.object({

  fullName:
    z.string()
    .min(2, "Full name must contain at least 2 characters")
    .optional(),


  email:
    z.string()
    .email("Invalid email address")
    .optional(),


  phone:
    z.string()
    .min(8, "Phone number is too short")
    .optional(),


  licenseNumber:
    z.string()
    .min(3, "License number is required")
    .optional()

});




// Update driver status validation

export const updateDriverStatusSchema =
z.object({

  status:
    z.enum([

      "AVAILABLE",

      "OFF_DUTY"

    ])

});