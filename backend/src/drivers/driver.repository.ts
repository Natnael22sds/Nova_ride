import prisma from "../prisma/client";
import { DriverStatus } from "@prisma/client";
import bcrypt from "bcrypt";


export async function createDriver(data: {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  licenseNumber: string;
}) {

  return prisma.$transaction(async (tx) => {


    // Check existing user
    const existingUser =
      await tx.user.findUnique({
        where:{
          email:data.email
        }
      });


    if(existingUser){
      throw new Error(
        "Email already exists"
      );
    }



    // Hash password
    const passwordHash =
      await bcrypt.hash(
        data.password,
        10
      );



    // Create User account
    const user =
      await tx.user.create({

        data:{
          fullName:data.fullName,

          email:data.email,

          passwordHash,

          role:"DRIVER"

        }

      });



    // Create Driver profile
    const driver =
      await tx.driver.create({

        data:{

          userId:user.id,

          phone:data.phone,

          licenseNumber:data.licenseNumber

        },

        include:{
          user:true
        }

      });



    return driver;

  });

}

export async function getDrivers() {
  return prisma.driver.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getDriverById(id: string) {
  return prisma.driver.findUnique({
    where: {
      id,
    },
  });
}

export async function updateDriverStatus(
  id: string,
  status: DriverStatus
) {
  return prisma.driver.update({
    where: {
      id,
    },
    data: {
      status,
    },
  });
}

export async function getAvailableDrivers() {

  return prisma.driver.findMany({

    where: {
      status: "AVAILABLE"
    },

    orderBy: {
      createdAt: "desc"
    }

  });

}