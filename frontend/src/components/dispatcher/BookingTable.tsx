import {
  useState
} from "react";

import type {
  DispatcherBooking
} from "../../types/dispatcher";

import AssignBookingModal
from "./AssignBookingModal";

import {

  approveBooking,

  markDriverEnRoute,

  markDriverArrived,

  markPassengerPickedUp,

  completeBooking,

  cancelBooking

} from "../../api/booking";

interface Props{

  title:string;

  bookings:
    DispatcherBooking[];

  reload:
    ()=>void;

  drivers?:
    any[];

  vehicles?:
    any[];

}

export default function BookingTable({

  title,

  bookings,

  reload,

  drivers = [],

  vehicles = []

}:Props){

const [

selectedBooking,

setSelectedBooking

] = useState<DispatcherBooking | null>(null);

async function handleApprove(
  bookingId:string
){

  try{

    await approveBooking(
      bookingId
    );

    alert(
      "Booking approved successfully"
    );

    reload();

  }catch(error:any){

    console.error(error);

    alert(
      error.response?.data?.message ||
      "Approval failed"
    );

  }

}

async function updateTripStatus(

  action:Function,

  bookingId:string,

  message:string

){

  try{

    await action(
      bookingId
    );

    alert(message);

    reload();

  }catch(error:any){

    console.error(error);

    alert(
      error.response?.data?.message ||
      "Action failed"
    );

  }

}

async function handleCancel(
  bookingId:string
){

  if(
    !window.confirm(
      "Cancel this booking?"
    )
  ){
    return;
  }

  try{

    await cancelBooking(
      bookingId
    );

    alert(
      "Booking cancelled successfully"
    );

    reload();

  }catch(error:any){

    console.error(error);

    alert(
      error.response?.data?.message ||
      "Cancellation failed"
    );

  }

}

function bookingStatusBadge(
  status:string
){

switch(status){

case "PENDING":

return(

<span className="
bg-yellow-100
text-yellow-700
px-3
py-1
rounded-full
text-sm
font-medium
">

Pending

</span>

);

case "APPROVED":

return(

<span className="
bg-blue-100
text-blue-700
px-3
py-1
rounded-full
text-sm
font-medium
">

Approved

</span>

);

case "DRIVER_ASSIGNED":

return(

<span className="
bg-indigo-100
text-indigo-700
px-3
py-1
rounded-full
text-sm
font-medium
">

Assigned

</span>

);

case "DRIVER_EN_ROUTE":

return(

<span className="
bg-orange-100
text-orange-700
px-3
py-1
rounded-full
text-sm
font-medium
">

En Route

</span>

);

case "DRIVER_ARRIVED":

return(

<span className="
bg-cyan-100
text-cyan-700
px-3
py-1
rounded-full
text-sm
font-medium
">

Arrived

</span>

);

case "PASSENGER_PICKED_UP":

return(

<span className="
bg-purple-100
text-purple-700
px-3
py-1
rounded-full
text-sm
font-medium
">

Picked Up

</span>

);

case "COMPLETED":

return(

<span className="
bg-green-100
text-green-700
px-3
py-1
rounded-full
text-sm
font-medium
">

Completed

</span>

);

case "CANCELLED":

return(

<span className="
bg-red-100
text-red-700
px-3
py-1
rounded-full
text-sm
font-medium
">

Cancelled

</span>

);

default:

return(

<span className="
bg-gray-100
text-gray-700
px-3
py-1
rounded-full
text-sm
">

{status}

</span>

);

}

}

function paymentMethodBadge(
  method:string
){

if(method === "PAYPAL"){

return(

<span className="
bg-purple-100
text-purple-700
px-3
py-1
rounded-full
text-sm
">

PayPal

</span>

);

}

if(
  method === "STRIPE" ||
  method === "CARD"
){

return(

<span className="
bg-blue-100
text-blue-700
px-3
py-1
rounded-full
text-sm
">

Card

</span>

);

}

return(

<span className="
bg-yellow-100
text-yellow-700
px-3
py-1
rounded-full
text-sm
">

Pay In Car

</span>

);

}

function paymentStatusBadge(
  status:string
){

if(status === "PAID"){

return(

<span className="
bg-green-100
text-green-700
px-3
py-1
rounded-full
text-sm
">

Paid

</span>

);

}

if(status === "REFUNDED"){

return(

<span className="
bg-red-100
text-red-700
px-3
py-1
rounded-full
text-sm
">

Refunded

</span>

);

}

return(

<span className="
bg-gray-100
text-gray-700
px-3
py-1
rounded-full
text-sm
">

Pending

</span>

);

}

function renderActions(
  booking: DispatcherBooking
){

  if(title === "Pending Bookings"){

    return(

      <div className="flex gap-2">

        <button

          onClick={()=>
            handleApprove(
              booking.id
            )
          }

          className="
          bg-green-600
          text-white
          px-3
          py-2
          rounded-lg
          hover:bg-green-700
          "

        >

          Approve

        </button>

        <button

          onClick={()=>
            handleCancel(
              booking.id
            )
          }

          className="
          bg-red-600
          text-white
          px-3
          py-2
          rounded-lg
          hover:bg-red-700
          "

        >

          Cancel

        </button>

      </div>

    );

  }

  if(title === "Approved Bookings"){

    return(

      <div className="flex gap-2">

        <button

          onClick={()=>
            setSelectedBooking(
              booking
            )
          }

          className="
          bg-blue-600
          text-white
          px-3
          py-2
          rounded-lg
          hover:bg-blue-700
          "

        >

          Assign

        </button>

        <button

          onClick={()=>
            handleCancel(
              booking.id
            )
          }

          className="
          bg-red-600
          text-white
          px-3
          py-2
          rounded-lg
          hover:bg-red-700
          "

        >

          Cancel

        </button>

      </div>

    );

  }

  if(title === "Assigned Trips"){

    switch(booking.bookingStatus){

      case "DRIVER_ASSIGNED":

        return(

          <button

            onClick={()=>
              updateTripStatus(

                markDriverEnRoute,

                booking.id,

                "Driver is now en route 🚗"

              )
            }

            className="
            bg-yellow-500
            text-white
            px-3
            py-2
            rounded-lg
            "

          >

            En Route

          </button>

        );

      case "DRIVER_EN_ROUTE":

        return(

          <button

            onClick={()=>
              updateTripStatus(

                markDriverArrived,

                booking.id,

                "Driver arrived 📍"

              )
            }

            className="
            bg-blue-600
            text-white
            px-3
            py-2
            rounded-lg
            "

          >

            Arrived

          </button>

        );

      case "DRIVER_ARRIVED":

        return(

          <button

            onClick={()=>
              updateTripStatus(

                markPassengerPickedUp,

                booking.id,

                "Passenger picked up 👤"

              )
            }

            className="
            bg-purple-600
            text-white
            px-3
            py-2
            rounded-lg
            "

          >

            Picked Up

          </button>

        );

      case "PASSENGER_PICKED_UP":

        return(

          <button

            onClick={()=>
              updateTripStatus(

                completeBooking,

                booking.id,

                "Trip completed successfully ✅"

              )
            }

            className="
            bg-green-600
            text-white
            px-3
            py-2
            rounded-lg
            "

          >

            Complete

          </button>

        );

      default:

        return(

          <span className="text-gray-400">

            —

          </span>

        );

    }

  }

  return(

    <span className="text-gray-400">

      —

    </span>

  );

}

return(

<div

className="
bg-white
rounded-xl
shadow
p-6
"

>

<h2

className="
text-2xl
font-bold
mb-6
"

>

{title}

</h2>

{

bookings.length === 0 ?

(

<p className="text-gray-500">

No {title.toLowerCase()} found.

</p>

)

:

(

<div className="overflow-x-auto">

<table className="w-full">

<thead>

<tr className="border-b bg-gray-50">

<th className="p-3 text-left">
Booking
</th>

<th className="p-3 text-left">
Customer
</th>

<th className="p-3 text-left">
Route
</th>

<th className="p-3 text-left">
Fare
</th>

<th className="p-3 text-left">
Status
</th>

<th className="p-3 text-left">
Payment Method
</th>

<th className="p-3 text-left">
Payment Status
</th>

<th className="p-3 text-left">
Actions
</th>

</tr>

</thead>

<tbody>

{

bookings.map((booking)=>(

<tr

key={booking.id}

className="
border-b
hover:bg-gray-50
"

>

<td className="p-3">

{booking.bookingReference}

</td>

<td className="p-3">

<div className="font-semibold">

{booking.customerName}

</div>

<div className="text-sm text-gray-500">

{booking.customerEmail}

</div>

</td>

<td className="p-3">

{booking.pickupAddress}

<br/>

↓

<br/>

{booking.destinationAddress}

</td>

<td className="p-3 font-semibold">

${booking.estimatedFare} CAD

</td>

<td className="p-3">

{

bookingStatusBadge(
  booking.bookingStatus
)

}

</td>

<td className="p-3">

{

paymentMethodBadge(

booking.paymentOption

)

}

</td>

<td className="p-3">

{

paymentStatusBadge(

booking.payment?.status ||

booking.paymentStatus

)

}

</td>

<td className="p-3">

{

renderActions(
  booking
)

}

</td>

</tr>

))

}

</tbody>

</table>

</div>

)

}

{

selectedBooking &&

<AssignBookingModal

bookingId={
  selectedBooking.id
}

drivers={
  drivers
}

vehicles={
  vehicles
}

close={()=>
  setSelectedBooking(null)
}

reload={
  reload
}

/>

}

</div>

);

}