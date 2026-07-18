import prisma from "../prisma/client";

import {
  VehicleStatus,
  VehicleType
} from "@prisma/client";



export async function createVehicle(
  data:any
){

  return prisma.vehicle.create({

    data

  });

}





export async function getVehicles(){

  return prisma.vehicle.findMany({

    orderBy:{

      createdAt:"desc"

    },


    include:{

      driver:{

        include:{

          user:{

            select:{

              fullName:true,

              email:true

            }

          }

        }

      }

    }

  });

}





export async function getAvailableVehicles(
  vehicleType?: VehicleType
){

  return prisma.vehicle.findMany({

    where:{

      status:"AVAILABLE",


      ...(vehicleType && {

        vehicleType

      })

    },


    include:{

      driver:{

        include:{

          user:{

            select:{

              fullName:true,

              email:true

            }

          }

        }

      }

    }

  });

}





export async function getVehicleById(
  id:string
){

  return prisma.vehicle.findUnique({

    where:{

      id

    },


    include:{

      driver:{

        include:{

          user:true

        }

      },


      bookings:true

    }

  });

}





export async function updateVehicle(
  id:string,
  data:any
){

  return prisma.vehicle.update({

    where:{

      id

    },


    data

  });

}





export async function updateVehicleStatus(
  id:string,
  status:VehicleStatus
){

  return prisma.vehicle.update({

    where:{

      id

    },


    data:{

      status

    }

  });

}