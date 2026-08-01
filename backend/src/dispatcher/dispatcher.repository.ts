import prisma from "../prisma/client";


export async function getDispatcherDashboard() {


  const pendingBookings =
    await prisma.booking.findMany({

      where: {
        bookingStatus: "PENDING"
      },

      include: {

        payment: true

      },

      orderBy: {
        createdAt: "desc"
      }

    });

const approvedBookings = await prisma.booking.findMany({
  where: {
    bookingStatus: "APPROVED",
    // paymentOption: {
    //   not: "PAY_IN_CAR",
    // },
  },
  include: {
    payment: true,
  },
  orderBy: {
    createdAt: "desc",
  },
});





  const waitingPaymentBookings =
    await prisma.booking.findMany({

      where: {
        bookingStatus: "WAITING_PAYMENT"
      },

      include: {

        payment: true

      },

      orderBy: {
        createdAt: "desc"
      }

    });






  const assignedTrips =
    await prisma.booking.findMany({

      where: {
        bookingStatus: "DRIVER_ASSIGNED"
      },


      include: {

        driver: {

          include: {

            user: true

          }

        },


        vehicle: true,


        payment: true

      },


      orderBy: {
        createdAt: "desc"
      }

    });








  const availableDrivers =
    await prisma.driver.findMany({

      where: {
        status: "AVAILABLE"
      },


      include: {

        user: true

      },


      orderBy: {
        createdAt: "desc"
      }

    });








  const availableVehicles =
    await prisma.vehicle.findMany({

      where: {
        status: "AVAILABLE"
      },


      orderBy: {
        createdAt: "desc"
      }

    });








  const busyDrivers =
    await prisma.driver.count({

      where: {
        status: "BUSY"
      }

    });







  const availableDriversCount =
    await prisma.driver.count({

      where: {
        status: "AVAILABLE"
      }

    });








  const busyVehicles =
    await prisma.vehicle.count({

      where: {
        status: "BUSY"
      }

    });








  const availableVehiclesCount =
    await prisma.vehicle.count({

      where: {
        status: "AVAILABLE"
      }

    });








  const pendingBookingsCount =
    await prisma.booking.count({

      where: {
        bookingStatus: "PENDING"
      }

    });








  const waitingPaymentBookingsCount =
    await prisma.booking.count({

      where: {
        bookingStatus: "WAITING_PAYMENT"
      }

    });








  const completedTrips =
    await prisma.booking.count({

      where: {
        bookingStatus: "COMPLETED"
      }

    });









  return {


    statistics: {


      pendingBookings:
        pendingBookingsCount,


      waitingPaymentBookings:
        waitingPaymentBookingsCount,


      completedTrips,


      availableDrivers:
        availableDriversCount,


      busyDrivers,


      availableVehicles:
        availableVehiclesCount,


      busyVehicles


    },



    pendingBookings,
    
    approvedBookings,


    waitingPaymentBookings,


    assignedTrips,


    availableDrivers,


    availableVehicles


  };


}