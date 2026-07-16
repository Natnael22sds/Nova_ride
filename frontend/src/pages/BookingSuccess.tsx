import {
  useEffect,
  useState
} from "react";

import {
  useParams
} from "react-router-dom";

import api from "../api/axios";


interface Booking {

  bookingReference:string;

  customerName:string;

  pickupAddress:string;

  destinationAddress:string;

  pickupDateTime:string;

  passengers:number;

  estimatedFare:number;

  paymentOption:string;

  bookingStatus:string;

}



export default function BookingSuccess(){

  const { id } = useParams();


  const [booking,setBooking] =
    useState<Booking | null>(null);


  const [loading,setLoading] =
    useState(true);



  useEffect(()=>{


    async function fetchBooking(){


      try{


        const response =
          await api.get(
            `/bookings/${id}`
          );


        setBooking(
          response.data.data
        );


      }catch(error){

        console.error(error);

      }finally{

        setLoading(false);

      }


    }


    if(id){

      fetchBooking();

    }


  },[id]);



  if(loading){

    return (

      <div className="
      min-h-screen
      flex
      items-center
      justify-center
      ">

        Loading booking...

      </div>

    );

  }



  if(!booking){

    return (

      <div className="
      min-h-screen
      flex
      items-center
      justify-center
      ">

        Booking not found.

      </div>

    );

  }



return (

<div className="
min-h-screen
bg-gray-100
py-10
px-5
">


<div className="
max-w-xl
mx-auto
bg-white
rounded-xl
shadow
p-8
">


<h1 className="
text-3xl
font-bold
text-green-600
mb-5
">

✅ Booking Submitted

</h1>


<p className="mb-5 text-gray-600">

Thank you for choosing NovaRide.

</p>



<div className="
space-y-3
">


<p>

<strong>
Booking Reference:
</strong>

{" "}

{booking.bookingReference}

</p>



<p>

<strong>
Route:
</strong>

<br/>

{booking.pickupAddress}

↓

<br/>

{booking.destinationAddress}

</p>



<p>

<strong>
Pickup Time:
</strong>

{" "}

{new Date(
booking.pickupDateTime
).toLocaleString()}

</p>



<p>

<strong>
Passengers:
</strong>

{" "}

{booking.passengers}

</p>



<p className="
text-2xl
font-bold
text-green-600
">

${booking.estimatedFare} CAD

</p>



<p>

<strong>
Payment:
</strong>

{" "}

{booking.paymentOption}

</p>



<p>

<strong>
Status:
</strong>

{" "}

{booking.bookingStatus}

</p>



</div>


<p className="
mt-8
text-gray-500
">

You will receive an email when your booking is approved.

</p>


</div>


</div>

);


}