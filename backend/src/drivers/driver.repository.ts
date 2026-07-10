import prisma from "../prisma/client";
import { DriverStatus } from "@prisma/client";

export async function createDriver(data: {
  fullName: string;
  email: string;
  phone: string;
  licenseNumber: string;
}) {
  return prisma.driver.create({
    data,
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