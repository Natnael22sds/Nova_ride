import { BookingStatus } from "@prisma/client";


const transitions: Record<BookingStatus, BookingStatus[]> = {

  PENDING: [
    "APPROVED",
    "REJECTED",
    "CANCELLED"
  ],


  APPROVED: [
    "WAITING_PAYMENT",
    "DRIVER_ASSIGNED",
    "CANCELLED"
  ],


  REJECTED: [],


  WAITING_PAYMENT: [
    "CONFIRMED",
    "CANCELLED"
  ],


  CONFIRMED: [
    "DRIVER_ASSIGNED",
    "CANCELLED"
  ],


  DRIVER_ASSIGNED: [
    "DRIVER_EN_ROUTE",
    "CANCELLED"
  ],


  DRIVER_EN_ROUTE: [
    "DRIVER_ARRIVED",
    "CANCELLED"
  ],


  DRIVER_ARRIVED: [
    "PASSENGER_PICKED_UP",
    "CANCELLED"
  ],


  PASSENGER_PICKED_UP: [
    "COMPLETED"
  ],


  COMPLETED: [],


  CANCELLED: []

};


export function canTransition(
  current: BookingStatus,
  next: BookingStatus
) {

  return transitions[current].includes(next);

}