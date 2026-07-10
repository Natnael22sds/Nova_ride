import { DriverStatus } from "@prisma/client";

import {
  createDriver,
  getDrivers,
  getDriverById,
  updateDriverStatus,
} from "./driver.repository";

export function createDriverService(data: {
  fullName: string;
  email: string;
  phone: string;
  licenseNumber: string;
}) {
  return createDriver(data);
}

export function getDriversService() {
  return getDrivers();
}

export function getDriverService(id: string) {
  return getDriverById(id);
}

export function updateDriverStatusService(
  id: string,
  status: DriverStatus
) {
  return updateDriverStatus(id, status);
}