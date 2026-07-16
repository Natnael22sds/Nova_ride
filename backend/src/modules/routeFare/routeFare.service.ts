import {
 createRouteFare
} from "./routeFare.repository";
import {
 getRouteFares
} from "./routeFare.repository";



export async function getRouteFaresService(){

 return getRouteFares();

}


export async function createRouteFareService(
 data:{
    pickupAddress:string;
    destinationAddress:string;
    fare:number;
 }
){


 if(data.fare <= 0){

  throw new Error(
    "Fare must be greater than zero"
  );

 }


 return createRouteFare(data);


}