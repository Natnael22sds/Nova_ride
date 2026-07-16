import api from "./axios";

export async function getRouteFares() {
  const response = await api.get("/route-fares");
  return response.data.data;
}