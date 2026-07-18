import {

  createVehicle,

  getVehicles,

  getAvailableVehicles,

  getVehicleById,

  updateVehicle,

  updateVehicleStatus

} from "./vehicle.repository";

import {
  VehicleStatus,
  VehicleType
} from "@prisma/client";





export function createVehicleService(
  data:any
){

  return createVehicle(
    data
  );

}





export function getVehiclesService(){

  return getVehicles();

}





export function getVehicleByIdService(
  id:string
){

  return getVehicleById(
    id
  );

}





export function updateVehicleService(
  id:string,
  data:any
){

  return updateVehicle(
    id,
    data
  );

}





export function updateVehicleStatusService(
  id:string,
  status:VehicleStatus
){

  return updateVehicleStatus(
    id,
    status
  );

}





export function getAvailableVehiclesService(
  type?: string
){

  return getAvailableVehicles(
    type as VehicleType | undefined
  );

}