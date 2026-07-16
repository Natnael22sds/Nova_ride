import {
 useForm
} from "react-hook-form";
import {
 z
} from "zod";
import {
 zodResolver
} from "@hookform/resolvers/zod";
import api from "../api/axios";
import { useEffect, useState } from "react";
import RouteCard from "../components/RouteCard";
import { getRouteFares } from "../api/routeFare";
import type { RouteFare } from "../types/routeFare";
import { useNavigate } from "react-router-dom";


const bookingSchema = z.object({

customerName:
 z.string().min(2),

customerEmail:
 z.string().email(),

customerPhone:
 z.string().min(5),

pickupDateTime:
 z.string(),

passengers:
 z.coerce.number().min(1),

luggage:
 z.coerce.number().optional(),

flightNumber:
 z.string().optional(),

notes:
 z.string().optional(),

paymentOption: z.enum([
  "PAY_IN_CAR",
  "CARD",
  "PAYPAL"
])

});


type BookingForm =
z.input<typeof bookingSchema>;

type BookingData =
z.output<typeof bookingSchema>;

export default function Booking(){

  const navigate = useNavigate();

const {
  register,
  handleSubmit,
} = useForm<BookingForm, any, BookingData>({
  resolver: zodResolver(bookingSchema)
});

const [routes, setRoutes] =
  useState<RouteFare[]>([]);

const [selectedRoute, setSelectedRoute] =
  useState<RouteFare | null>(null);

useEffect(() => {

  async function loadRoutes() {

    try {

      // const data =
      //   await getRouteFares();

      // setRoutes(data);

      const data =
  await getRouteFares();

console.log("Route fares:", data);

setRoutes(data);

    } catch (error) {

      console.error(error);

    }

  }

  loadRoutes();

}, []);

const submit = async (
  data: BookingData
) => {

  if (!selectedRoute) {

    alert("Please select a route.");

    return;

  }

  try {

    const response =
      await api.post("/bookings", {

        ...data,

        routeFareId:
          selectedRoute.id

      });

    console.log(response.data);

    

   navigate(
  `/booking-success/${response.data.data.id}`
);

  } catch (error: any) {

    console.error(
      error.response?.data || error
    );

    alert(
      error.response?.data?.message ||
      "Booking failed"
    );

  }

};



return (

<div className="
min-h-screen
bg-gray-100
py-10
px-5
">

<div className="
max-w-3xl
mx-auto
bg-white
p-8
rounded-xl
shadow
">

<h1 className="
text-4xl
font-bold
mb-8
">
Book Your NovaRide
</h1>

<div className="mb-10">

  <h2 className="text-3xl font-bold mb-6">

    Choose Your Route

  </h2>

  <div className="grid md:grid-cols-2 gap-6">

    {routes.map(route => (

      <RouteCard

        key={route.id}

        route={route}

        selected={selectedRoute?.id === route.id}

        onSelect={() => setSelectedRoute(route)}

      />

    ))}

  </div>

</div>

{selectedRoute && (

  <div className="bg-gray-50 rounded-xl p-5 mb-8 border">

    <h3 className="text-xl font-semibold mb-3">

      Booking Summary

    </h3>

    <p>

      <strong>Pickup:</strong>{" "}

      {selectedRoute.pickupAddress}

    </p>

    <p>

      <strong>Destination:</strong>{" "}

      {selectedRoute.destinationAddress}

    </p>

   <div className="mt-4">

  <p className="text-sm text-gray-500">

    Fare

  </p>

  <p className="text-3xl font-bold text-green-600">

    ${selectedRoute.fare} CAD

  </p>

</div>

  </div>

)}


<form
  onSubmit={handleSubmit(
    submit,
    (errors) => {
      console.log("Validation Errors:", errors);
    }
  )}
  className="space-y-5"
>

<input
className="input"
placeholder="Full Name"
{...register("customerName")}
/>

<input
className="input"
placeholder="Email"
{...register("customerEmail")}
/>

<input
className="input"
placeholder="Phone"
{...register("customerPhone")}
/>

<input

type="datetime-local"

className="input"

{...register("pickupDateTime")}

/>

<input

type="number"

className="input"

placeholder="Passengers"

{...register("passengers")}

/>

<input

type="number"

className="input"

placeholder="Luggage"

{...register("luggage")}

/>

<input

className="input"

placeholder="Flight Number"

{...register("flightNumber")}

/>

<textarea

className="input"

placeholder="Notes"

{...register("notes")}

/>

<div className="space-y-3">

<h3 className="text-xl font-semibold">
Payment Method
</h3>


<label className="flex items-center gap-3 border p-4 rounded-lg cursor-pointer">

<input
type="radio"
value="PAY_IN_CAR"
{...register("paymentOption")}
/>

<span>
💵 Pay in Car
</span>

</label>



<label className="flex items-center gap-3 border p-4 rounded-lg cursor-pointer">

<input
type="radio"
value="STRIPE"
{...register("paymentOption")}
/>

<span>
💳 Card, Apple Pay, or Google Pay
</span>

</label>




<label className="flex items-center gap-3 border p-4 rounded-lg cursor-pointer">

<input
type="radio"
value="PAYPAL"
{...register("paymentOption")}
/>

<span>
🅿️ PayPal
</span>

</label>


</div>

<button
type="submit"
disabled={!selectedRoute}
className={`
px-8
py-3
rounded-lg
text-white
${
  selectedRoute
    ? "bg-black"
    : "bg-gray-400 cursor-not-allowed"
}
`}
>
Confirm Booking

</button>
</form>
</div>

</div>

);

}