import prisma from "../prisma/client";

export async function getDriverDashboard(
  userId: string
) {

  // Find the driver account belonging to the logged-in user
  const driver = await prisma.driver.findUnique({

    where: {
      userId
    }

  });

  if (!driver) {

    throw new Error("Driver not found");

  }

  const currentTrip =
    await prisma.booking.findFirst({

      where: {

        driverId: driver.id,

        bookingStatus: {

          in: [
            "DRIVER_ASSIGNED",
            "DRIVER_EN_ROUTE",
            "PASSENGER_PICKED_UP"
          ]

        }

      },

      include: {

        vehicle: true

      },

      orderBy: {

        pickupDateTime: "asc"

      }

    });

  const completedTrips =
    await prisma.booking.count({

      where: {

        driverId: driver.id,

        bookingStatus: "COMPLETED"

      }

    });

  return {

    driver: {

      id: driver.id,
      status: driver.status

    },

    currentTrip,

    completedTrips

  };

}