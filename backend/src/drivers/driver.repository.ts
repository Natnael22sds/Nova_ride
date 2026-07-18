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

    const existingUser =
      await tx.user.findUnique({
        where: {
          email: data.email
        }
      });

    if (existingUser) {
      throw new Error("Email already exists");
    }

    const passwordHash =
      await bcrypt.hash(
        data.password,
        10
      );

    const user =
      await tx.user.create({

        data: {

          fullName: data.fullName,

          email: data.email,

          passwordHash,

          role: "DRIVER"

        }

      });

    return tx.driver.create({

      data: {

        userId: user.id,

        phone: data.phone,

        licenseNumber: data.licenseNumber

      },

      include: {

        user: true,

        vehicle: true

      }

    });

  });

}

export async function getDrivers() {

  return prisma.driver.findMany({

    orderBy: {
      createdAt: "desc",
    },

    include: {

      user: {

        select: {

          id:true,

          fullName:true,

          email:true,

          role:true

        }

      },

      vehicle:true

    }

  });

}

export async function getAvailableDrivers() {

  return prisma.driver.findMany({

    where: {

      status: "AVAILABLE"

    },

    include: {

      user: true,

      vehicle: true

    },

    orderBy: {

      createdAt: "desc"

    }

  });

}

export async function getDriverById(id:string){

 return prisma.driver.findUnique({

  where:{
    id
  },

  include:{

    user:{
      select:{
        id:true,
        fullName:true,
        email:true,
        role:true
      }
    },

    vehicle:true,

    bookings:true

  }

 });

}

export async function updateDriver(

  id: string,

  data: {

    fullName?: string;

    email?: string;

    phone?: string;

    licenseNumber?: string;

  }

) {

  return prisma.$transaction(async (tx) => {

    const driver =
      await tx.driver.findUnique({

        where: {
          id
        },

        include: {
          user: true
        }

      });

    if (!driver) {

      throw new Error(
        "Driver not found"
      );

    }

    await tx.user.update({

      where: {
        id: driver.userId
      },

      data: {

        fullName: data.fullName,

        email: data.email

      }

    });

    return tx.driver.update({

      where: {
        id
      },

      data: {

        phone: data.phone,

        licenseNumber: data.licenseNumber

      },

      include: {

        user: true,

        vehicle: true

      }

    });

  });

}

export async function updateDriverStatus(

  id: string,

  status: DriverStatus

) {

  return prisma.driver.update({

    where: {

      id

    },

    data: {

      status

    },

    include: {

      user: true,

      vehicle: true

    }

  });

}