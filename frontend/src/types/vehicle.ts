export interface Vehicle {

id:string;

make:string;

model:string;

year:number;

color:string;

plateNumber:string;

vehicleType:
"SEDAN" |
"SUV" |
"HIGHLANDER" |
"VAN";


passengerCapacity:number;

luggageCapacity:number;


status:
"AVAILABLE" |
"BUSY" |
"MAINTENANCE" |
"OFFLINE";


driver?:{

 user:{
  fullName:string;
 }

}

}