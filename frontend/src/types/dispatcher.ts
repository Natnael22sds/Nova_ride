export interface DispatcherBooking {

  id:string;

  bookingReference:string;


  // Customer information

  customerName:string;

  customerEmail:string;

  customerPhone:string;



  // Trip information

  pickupAddress:string;

  destinationAddress:string;

  pickupDateTime:string;


  passengers:number;

  luggage?:number;


  flightNumber?:string;

  notes?:string;


  isAirportPickup:boolean;



  // Vehicle preference

  preferredVehicleType:
    "SEDAN"
    | "SUV"
    | "HIGHLANDER"
    | "VAN";



  // Fare

  estimatedFare:number;
  approvedFare: number;

  //time
  



  // Payment

  paymentOption:
    "PAY_IN_CAR"
    | "CARD"
    | "PAYPAL";


  paymentStatus:string;


  payment?:{

    status:string;

  };



  // Booking lifecycle

  bookingStatus:
    | "PENDING"
    | "APPROVED"
    | "DRIVER_ASSIGNED"
    | "DRIVER_EN_ROUTE"
    | "DRIVER_ARRIVED"
    | "PASSENGER_PICKED_UP"
    | "COMPLETED"
    | "CANCELLED";




  // Assignment

  driverId?:string | null;

  vehicleId?:string | null;



  driver?:{

    id:string;

    user?:{

      fullName:string;

      email:string;

    };

  };



  vehicle?:{

    id:string;

    make:string;

    model:string;

    plateNumber:string;

    vehicleType:string;

  };



  createdAt:string;

  updatedAt:string;

}