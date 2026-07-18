import prisma from "../prisma/client";
import { canTransition } from "../utils/bookingStatus";
import crypto from "crypto";
import { Prisma } from "@prisma/client";

interface GetBookingsOptions {
  page: number;
  limit: number;
  status?: string;
  paymentStatus?: string;
  customerName?: string;
  bookingReference?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}


async function validateTransition(
  tx: any,
  bookingId: string,
  nextStatus: any
) {

  const booking = await tx.booking.findUnique({
    where: {
      id: bookingId
    }
  });


  if (!booking) {
    throw new Error("Booking not found");
  }


  if (
    !canTransition(
      booking.bookingStatus,
      nextStatus
    )
  ) {

    throw new Error(
      `Cannot change booking from ${booking.bookingStatus} to ${nextStatus}`
    );

  }


  return booking;

}

export async function findPendingBookings(){

  return prisma.booking.findMany({

    where: {

      bookingStatus: "PENDING"

    },

    include: {

      routeFare: true,

      payment: true,

      driver: true,

      vehicle: true

    },

    orderBy: {

      createdAt: "desc"

    }

  });

}



export async function approveBooking(
  bookingId:string,
  approvedById:string
){

  return prisma.booking.update({

    where:{
      id: bookingId
    },

    data:{

      bookingStatus:"APPROVED",

      approvedById,

      approvedAt:new Date()

    },

    include:{

      routeFare:true

    }

  });

}


export async function findBookingById(
  id: string
) {

  return prisma.booking.findUnique({

    where: {
      id
    },

    include: {

      routeFare: true,

      driver: true,

      vehicle: true,

      payment: true

    }

  });

}

export async function getAllBookings(
  options: GetBookingsOptions
) {

  const {
    page,
    limit,
    status,
    paymentStatus,
    customerName,
    bookingReference,
    sortBy = "createdAt",
    order = "desc"
  } = options;

  const skip = (page - 1) * limit;

  const where: any = {};

  if (status) {
    where.bookingStatus = status;
  }

  if (paymentStatus) {
    where.paymentStatus = paymentStatus;
  }

  if (customerName) {
    where.customerName = {
      contains: customerName,
      mode: "insensitive"
    };
  }

  if (bookingReference) {
    where.bookingReference = {
      contains: bookingReference,
      mode: "insensitive"
    };
  }

  const bookings = await prisma.booking.findMany({

    where,

    include: {
      driver: true,
      vehicle: true
    },

    orderBy: {
      [sortBy]: order
    },

    skip,

    take: limit

  });

  const totalItems = await prisma.booking.count({
    where
  });

  return {
    bookings,
    totalItems
  };

}


export async function getBookingById(
  id: string
) {

  const booking =
    await prisma.booking.findUnique({

      where: {
        id
      },

      include: {
        driver: true,
        vehicle: true
      }

    });

  if (!booking) {
    throw new Error("Booking not found");
  }

  return booking;

}



export async function createBooking(
  data: Prisma.BookingCreateInput
) {

  return prisma.booking.create({

    data,

    include: {

      routeFare: true,

      payment: true,

      driver: {
        include:{
          user:true
        }
      },

      vehicle:true

    }

  });

}



export async function cancelBooking(
  bookingId: string
) {

  return prisma.$transaction(async (tx) => {


    const booking =
      await validateTransition(
        tx,
        bookingId,
        "CANCELLED"
      );



    const pickupTime =
      new Date(booking.pickupDateTime);


    const now =
      new Date();


    const difference =
      pickupTime.getTime() - now.getTime();


    const oneHour =
      60 * 60 * 1000;



    if (difference < oneHour) {

      throw new Error(
        "Cancellation must be made at least 1 hour before pickup"
      );

    }



    await tx.booking.update({

      where:{
        id: bookingId
      },


      data:{

        bookingStatus:"CANCELLED",

        cancelledAt:new Date()

      }

    });



    if(booking.driverId){

      await tx.driver.update({

        where:{
          id:booking.driverId
        },


        data:{
          status:"AVAILABLE"
        }

      });

    }



    if(booking.vehicleId){

      await tx.vehicle.update({

        where:{
          id:booking.vehicleId
        },


        data:{
          status:"AVAILABLE",
          driverId:null
        }

      });

    }



  const updatedBooking =
  await tx.booking.findUnique({

    where:{
      id:bookingId
    },


    include:{

      driver:true,

      vehicle:true

    }

  });



if(!updatedBooking){

  throw new Error(
    "Booking not found after cancellation"
  );

}



return updatedBooking;




});

}





export async function updateBookingStatus(
  id: string,
  status: any
) {

  return prisma.$transaction(async (tx) => {


    await validateTransition(
      tx,
      id,
      status
    );


    return tx.booking.update({

      where: {
        id
      },

      data: {
        bookingStatus: status
      }

    });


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


    const booking =
      await validateTransition(
        tx,
        bookingId,
        status
      );



    await tx.booking.update({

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




    // Free driver and vehicle after completing trip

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
            status: "AVAILABLE",
            driverId: null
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


    // 1. Get booking
    const booking =
      await tx.booking.findUnique({

        where: {
          id: bookingId
        }

      });



    if (!booking) {

      throw new Error(
        "Booking not found"
      );

    }




    // 2. Validate booking status

    if (
      booking.bookingStatus === "COMPLETED" ||
      booking.bookingStatus === "CANCELLED"
    ) {

      throw new Error(
        "Completed or cancelled bookings cannot be assigned"
      );

    }



    if (
      booking.bookingStatus !== "APPROVED"
    ) {

      throw new Error(
        "Only approved bookings can be assigned"
      );

    }




    // 3. Check if already assigned

    if (
      booking.driverId ||
      booking.vehicleId
    ) {

      throw new Error(
        "This booking already has an assigned driver or vehicle"
      );

    }






    // 4. Find driver with user information

    const driver =
      await tx.driver.findUnique({

        where: {
          id: driverId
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





    if (
      driver.status !== "AVAILABLE"
    ) {

      throw new Error(
        "Driver is currently unavailable"
      );

    }







    // 5. Find vehicle

    const vehicle =
      await tx.vehicle.findUnique({

        where: {
          id: vehicleId
        }

      });






    if (!vehicle) {

      throw new Error(
        "Vehicle not found"
      );

    }







    if (
      vehicle.status !== "AVAILABLE"
    ) {

      throw new Error(
        "Vehicle is currently unavailable"
      );

    }








    // 6. Assign booking

   // 6. Assign booking

const completeToken =
  crypto.randomUUID();


await tx.booking.update({

  where: {
    id: bookingId
  },


  data: {

    driverId,

    vehicleId,

    approvedById,

    approvedAt:
      new Date(),

    completeToken,

    bookingStatus:
      "DRIVER_ASSIGNED"

  }

});







    // 7. Update driver status

    await tx.driver.update({

      where: {
        id: driverId
      },


      data: {

        status:
          "BUSY"

      }

    });









    // 8. Update vehicle status

    await tx.vehicle.update({

      where: {
        id: vehicleId
      },


      data: {

        status:
          "BUSY",


        driverId

      }

    });









    // 9. Return updated booking

    const updatedBooking =
      await tx.booking.findUnique({

        where: {
          id: bookingId
        },


        include: {


          driver: {

            include: {

              user: true

            }

          },


          vehicle: true,


          payment: true


        }

      });






    if (!updatedBooking) {

      throw new Error(
        "Booking not found after assignment"
      );

    }



    return updatedBooking;


  });


}


export async function markDriverArrived(
  bookingId: string
) {

  return prisma.$transaction(async (tx) => {

    const booking =
      await tx.booking.findUnique({

        where: {
          id: bookingId
        }

      });


    if (!booking) {

      throw new Error(
        "Booking not found"
      );

    }


    if (booking.bookingStatus !== "DRIVER_ASSIGNED") {

      throw new Error(
        "Only assigned bookings can be marked as arrived"
      );

    }


    await tx.booking.update({

      where: {
        id: bookingId
      },

      data: {

        bookingStatus: "DRIVER_ARRIVED"

      }

    });


    const updatedBooking =
      await tx.booking.findUnique({

        where: {
          id: bookingId
        },

        include: {

          driver: {

            include: {

              user: true

            }

          },

          vehicle: true

        }

      });


    if (!updatedBooking) {

      throw new Error(
        "Booking not found after update"
      );

    }


    return updatedBooking;

  });

}


export async function completeBooking(
  bookingId: string
) {

  return prisma.$transaction(async (tx) => {


    const booking =
      await tx.booking.findUnique({

        where:{
          id: bookingId
        }

      });


    if(!booking){

      throw new Error(
        "Booking not found"
      );

    }



    if(
      booking.bookingStatus !== "PASSENGER_PICKED_UP"
    ){

      throw new Error(
        "Only picked up bookings can be completed"
      );

    }



    await tx.booking.update({

      where:{
        id: bookingId
      },

      data:{

        bookingStatus:
          "COMPLETED",

        completedAt:
          new Date()

      }

    });



    // Release driver
    if(booking.driverId){

      await tx.driver.update({

        where:{
          id: booking.driverId
        },

        data:{

          status:
            "AVAILABLE"

        }

      });

    }



    // Release vehicle
    if(booking.vehicleId){

      await tx.vehicle.update({

        where:{
          id: booking.vehicleId
        },

        data:{

          status:
            "AVAILABLE",

          driverId:null

        }

      });

    }



    const updatedBooking =
      await tx.booking.findUnique({

        where:{
          id: bookingId
        },


        include:{

          driver:{

            include:{

              user:true

            }

          },

          vehicle:true,

          payment:true

        }

      });



    if(!updatedBooking){

      throw new Error(
        "Booking not found after completion"
      );

    }



    return updatedBooking;


  });

}


export async function markPassengerPickedUp(
  bookingId: string
) {

  return prisma.$transaction(async (tx) => {


    const booking =
      await tx.booking.findUnique({

        where: {
          id: bookingId
        }

      });


    if (!booking) {

      throw new Error(
        "Booking not found"
      );

    }


    if (
      booking.bookingStatus !== "DRIVER_ARRIVED"
    ) {

      throw new Error(
        "Only arrived bookings can be marked as passenger picked up"
      );

    }



    await tx.booking.update({

      where: {
        id: bookingId
      },


      data: {

        bookingStatus:
          "PASSENGER_PICKED_UP",

        pickedUpAt:
          new Date()

      }

    });



    const updatedBooking =
      await tx.booking.findUnique({

        where: {
          id: bookingId
        },


        include: {

          driver: {

            include: {

              user: true

            }

          },

          vehicle: true

        }

      });



    if (!updatedBooking) {

      throw new Error(
        "Booking not found after pickup"
      );

    }



    return updatedBooking;


  });

}


export async function markDriverEnRoute(
  bookingId: string
) {

  return prisma.$transaction(async (tx) => {


    const booking =
      await tx.booking.findUnique({

        where:{
          id: bookingId
        }

      });


    if(!booking){

      throw new Error(
        "Booking not found"
      );

    }



    if(
      booking.bookingStatus !== "DRIVER_ASSIGNED"
    ){

      throw new Error(
        "Only assigned bookings can be marked as en route"
      );

    }



    await tx.booking.update({

      where:{
        id: bookingId
      },

      data:{

        bookingStatus:
          "DRIVER_EN_ROUTE"

      }

    });



    const updatedBooking =
      await tx.booking.findUnique({

        where:{
          id: bookingId
        },


        include:{

          driver:{
            include:{
              user:true
            }
          },

          vehicle:true

        }

      });



    if(!updatedBooking){

      throw new Error(
        "Booking not found after update"
      );

    }



    return updatedBooking;


  });

}