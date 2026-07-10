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