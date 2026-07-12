import { DriverStatus } from "@prisma/client";

import {
  createDriver,
  getDrivers,
  getDriverById,
  updateDriverStatus,
  getAvailableDrivers
} from "./driver.repository";


interface CreateDriverInput {

  fullName: string;

  email: string;

  password: string;

  phone: string;

  licenseNumber: string;

}



export async function getAvailableDriversService(){

  return getAvailableDrivers();

}



export async function createDriverService(
  data: CreateDriverInput
){

  return createDriver(data);

}



export function getDriversService(){

  return getDrivers();

}



export function getDriverService(
  id: string
){

  return getDriverById(id);

}



export function updateDriverStatusService(
  id: string,
  status: DriverStatus
){

  return updateDriverStatus(
    id,
    status
  );

}