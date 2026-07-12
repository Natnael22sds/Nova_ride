import { z } from "zod";


export const createDriverSchema =
z.object({

 fullName:z.string(),

 email:z.string().email(),

 password:z.string()
   .min(6),


 phone:z.string(),

 licenseNumber:z.string()

});