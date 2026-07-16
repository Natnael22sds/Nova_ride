export interface DispatcherBooking {

  id: string;

  bookingReference: string;

  customerName: string;

  customerEmail: string;

  customerPhone: string;


  pickupAddress: string;

  destinationAddress: string;


  estimatedFare: number;


  bookingStatus: string;

  paymentStatus: string;


  paymentOption:
    | "PAY_IN_CAR"
    | "CARD"
    | "PAYPAL";



  payment?: {

    id: string;

    provider: string;

    status: string;

    amount: number;

    transactionId?: string | null;

    refundTransactionId?: string | null;

  };



  driver?: {

    id:string;

    name:string;

  };


  vehicle?: {

    id:string;

    plateNumber:string;

    type:string;

  };

}