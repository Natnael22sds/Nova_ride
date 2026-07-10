import prisma from "../prisma/client";


export async function createBooking(data: any) {

  return prisma.booking.create({
    data
  });

}


export async function findBookingById(id:string){

  return prisma.booking.findUnique({
    where:{
      id
    }
  });

}

export async function getAllBookings() {
  return prisma.booking.findMany({
    orderBy: {
      createdAt: "desc"
    }
  });
}


export async function getBookingById(id: string) {
  return prisma.booking.findUnique({
    where: {
      id
    }
  });
}


export async function updateBookingStatus(
  id: string,
  status: "APPROVED" | "REJECTED" | "CANCELLED"
) {
  return prisma.booking.update({
    where: {
      id
    },
    data: {
      bookingStatus: status
    }
  });
}

export async function updateTripStatus(
  bookingId: string,
  status:
    | "DRIVER_EN_ROUTE"
    | "PASSENGER_PICKED_UP"
    | "COMPLETED"
) {

  return prisma.$transaction(async (tx) => {

    const booking = await tx.booking.update({

      where: {
        id: bookingId
      },

      data: {

        bookingStatus: status,

        ...(status === "PASSENGER_PICKED_UP" && {
          pickedUpAt: new Date()
        }),

        ...(status === "COMPLETED" && {
          completedAt: new Date()
        })

      }

    });


    // When trip is completed,
    // free the driver and vehicle

    if (status === "COMPLETED") {


      if (booking.driverId) {

        await tx.driver.update({

          where: {
            id: booking.driverId
          },

          data: {
            status: "AVAILABLE"
          }

        });

      }


      if (booking.vehicleId) {

        await tx.vehicle.update({

          where: {
            id: booking.vehicleId
          },

          data: {
            status: "AVAILABLE"
          }

        });

      }

    }


    return tx.booking.findUnique({

      where: {
        id: bookingId
      },

      include: {

        driver: true,

        vehicle: true

      }

    });


  });

}

export async function assignBooking(
  bookingId: string,
  driverId: string,
  vehicleId: string,
  approvedById: string
) {

  return prisma.$transaction(async (tx) => {

    await tx.booking.update({

      where: {
        id: bookingId
      },

      data: {

        driverId,

        vehicleId,

        approvedById,

        approvedAt: new Date(),

        bookingStatus: "DRIVER_ASSIGNED"

      }

    });



    await tx.driver.update({

      where: {
        id: driverId
      },

      data: {

        status: "BUSY"

      }

    });



    await tx.vehicle.update({

      where: {
        id: vehicleId
      },

      data: {

        status: "BUSY"

      }

    });



    // Return the final updated booking with latest driver and vehicle data

    return tx.booking.findUnique({

      where: {
        id: bookingId
      },

      include: {

        driver: true,

        vehicle: true

      }

    });


  });

}