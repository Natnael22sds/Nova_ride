import * as repository from "./vehicle.repository";

export function createVehicleService(data: any) {
  return repository.createVehicle(data);
}

export function getVehiclesService() {
  return repository.getVehicles();
}

export function getVehicleService(id: string) {
  return repository.getVehicleById(id);
}

export function assignDriverService(
  vehicleId: string,
  driverId: string
) {
  return repository.assignDriver(
    vehicleId,
    driverId
  );
}