import prisma from "../prisma/client";

export function createVehicle(data: any) {
  return prisma.vehicle.create({
    data
  });
}

export function getVehicles() {
  return prisma.vehicle.findMany({
    include: {
      driver: true
    },
    orderBy: {
      createdAt: "desc"
    }
  });
}

export function getVehicleById(id: string) {
  return prisma.vehicle.findUnique({
    where: {
      id
    },
    include: {
      driver: true
    }
  });
}

export function assignDriver(
  vehicleId: string,
  driverId: string
) {
  return prisma.vehicle.update({
    where: {
      id: vehicleId
    },
    data: {
      driverId
    }
  });
}

export async function getAvailableVehicles() {

  return prisma.vehicle.findMany({

    where: {
      status: "AVAILABLE"
    },

    orderBy: {
      createdAt: "desc"
    }

  });

}