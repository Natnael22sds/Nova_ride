import api from "./axios";


export async function getDispatcherDashboard(){

  const response =
    await api.get(
      "/dispatcher/dashboard"
    );


  return response.data.data;

}