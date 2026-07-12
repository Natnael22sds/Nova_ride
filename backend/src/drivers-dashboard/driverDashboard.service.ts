import { getDriverDashboard } from "./driverDashboard.repository";

export async function getDriverDashboardService(
  userId: string
) {
  return getDriverDashboard(userId);
}