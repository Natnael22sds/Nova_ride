import api from "./axios";


export async function getDrivers(){

 const response =
 await api.get(
  "/drivers"
 );

 return response.data.data;

}


export async function updateDriverStatus(
 id:string,
 status:string
){

 const response =
 await api.patch(
  `/drivers/${id}/status`,
  {
    status
  }
 );

 return response.data.data;

}

export async function createDriver(
data:any
){

const response =
await api.post(
"/drivers",
data
);


return response.data.data;

}