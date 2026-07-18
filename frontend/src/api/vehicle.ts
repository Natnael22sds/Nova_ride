import api from "./axios";


export async function getAvailableVehicles(
  type?: string
){

  const response =
    await api.get(
      "/vehicles/available",
      {
        params:{
          type
        }
      }
    );


  return response.data.data;

}

export async function getVehicles(){

 const response =
 await api.get(
  "/vehicles"
 );

 return response.data.data;

}


export async function updateVehicleStatus(
 id:string,
 status:string
){

 const response =
 await api.patch(
  `/vehicles/${id}/status`,
  {
   status
  }
 );

 return response.data.data;

}


export async function createVehicle(
data:any
){

const response =
await api.post(
"/vehicles",
data
);


return response.data.data;

}