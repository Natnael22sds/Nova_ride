import prisma from "../../prisma/prisma";


export async function findRouteFare(
  pickupAddress: string,
  destinationAddress: string
) {

  return prisma.routeFare.findFirst({

    where: {

      pickupAddress,

      destinationAddress,

      active: true

    }

  });

}



export async function createRouteFare(
  data:{
    pickupAddress:string;
    destinationAddress:string;
    fare:number;
  }
){

  return prisma.routeFare.create({

    data

  });

}

export async function getRouteFares(){

 return prisma.routeFare.findMany({

  where:{
    active:true
  },

  orderBy:{
    createdAt:"desc"
  }

 });

}