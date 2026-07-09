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