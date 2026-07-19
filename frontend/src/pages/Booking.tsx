import {
 useForm
} from "react-hook-form";
import CustomBookingCard from "../components/CustomBookingCard";
import {
 z
} from "zod";

import {
 zodResolver
} from "@hookform/resolvers/zod";

import api from "../api/axios";

import {
 useEffect,
 useState
} from "react";

import RouteCard from "../components/RouteCard";

import {
 getRouteFares
} from "../api/routeFare";

import type {
 RouteFare
} from "../types/routeFare";

import {
 useNavigate
} from "react-router-dom";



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



preferredVehicleType:
 z.enum([
  "SEDAN",
  "SUV",
  "HIGHLANDER",
  "VAN"
 ]),



paymentOption:
 z.enum([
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

 handleSubmit

} = useForm<
BookingForm,
any,
BookingData
>({

resolver:
 zodResolver(
 bookingSchema
 ),

defaultValues:{
 paymentOption:"PAY_IN_CAR",
 preferredVehicleType:"SEDAN"
}

});





const [
routes,
setRoutes
]=useState<RouteFare[]>([]);



const [
selectedRoute,
setSelectedRoute
]=useState<RouteFare|null>(null);





useEffect(()=>{


async function loadRoutes(){


try{


const data =
await getRouteFares();



setRoutes(data);



}catch(error){


console.error(
error
);


}


}



loadRoutes();



},[]);








const submit = async(
data:BookingData
)=>{


if(!selectedRoute){


alert(
"Please select a route"
);


return;


}




try{


const response =
await api.post(
"/bookings",
{

...data,


routeFareId:
selectedRoute.id


}

);





navigate(

`/booking-success/${response.data.data.id}`

);



}catch(error:any){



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


<h2 className="
text-3xl
font-bold
mb-6
">

Choose Your Route

</h2>




<div className="
grid
md:grid-cols-2
gap-6
">


{

routes.map(route=>(


<RouteCard

key={
route.id
}

route={
route
}

selected={
selectedRoute?.id === route.id
}


onSelect={()=>
setSelectedRoute(route)
}


/>


))


}
 <CustomBookingCard />


</div>


</div>






<form
  onSubmit={handleSubmit(submit)}
  className="space-y-6"
>
 {/* Choose Vehicle Type */}
<div>
  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
    <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
    Choose Vehicle Type
  </h3>
  
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
    {[
      { value: "SEDAN", label: "Sedan", icon: "🚗", desc: "4 seats" },
      { value: "SUV", label: "SUV", icon: "🚙", desc: "6 seats" },
      { value: "HIGHLANDER", label: "Highlander", icon: "🚘", desc: "7 seats" },
      { value: "VAN", label: "Van", icon: "🚐", desc: "8 seats" }
    ].map((vehicle) => (
      <label
        key={vehicle.value}
        className={`
          relative group border-2 rounded-lg p-3 cursor-pointer
          transition-all duration-200 hover:shadow-md hover:scale-[1.02]
          flex flex-col items-center gap-0.5
          border-gray-200 hover:border-gray-300 bg-white
          has-[:checked]:border-blue-500 
          has-[:checked]:bg-gradient-to-br 
          has-[:checked]:from-blue-50 
          has-[:checked]:to-indigo-50/50 
          has-[:checked]:shadow-sm 
          has-[:checked]:ring-1 
          has-[:checked]:ring-blue-500/20
        `}
      >
        <input
          type="radio"
          value={vehicle.value}
          {...register("preferredVehicleType")}
          className="absolute opacity-0"
        />
        
        {/* Icon */}
        <div className="text-2xl sm:text-3xl">{vehicle.icon}</div>
        
        {/* Label */}
        <span className="text-xs sm:text-sm font-semibold text-gray-800">
          {vehicle.label}
        </span>
        
        {/* Description */}
        <span className="text-[10px] sm:text-xs text-gray-500">{vehicle.desc}</span>
        
        {/* Custom Radio Button - Smaller */}
        <div className={`
          absolute top-1.5 right-1.5 w-4 h-4 rounded-full border-2 flex items-center justify-center
          transition-all duration-200
          border-gray-300 group-hover:border-gray-400
          has-[:checked]:border-blue-500 has-[:checked]:bg-blue-500
        `}>
          <svg className="w-2.5 h-2.5 text-white opacity-0 has-[:checked]:opacity-100 transition-opacity duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        {/* Selected Badge - Smaller */}
        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center shadow-md opacity-0 scale-0 has-[:checked]:opacity-100 has-[:checked]:scale-100 transition-all duration-200">
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        {/* Hover Shine Effect */}
        <div className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
        </div>
      </label>
    ))}
  </div>
</div>

  {/* Personal Information */}
  <div className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
          placeholder="Full Name"
          {...register("customerName")}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
          placeholder="Email"
          {...register("customerEmail")}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Phone <span className="text-red-500">*</span>
        </label>
        <input
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
          placeholder="Phone"
          {...register("customerPhone")}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Pickup Date & Time <span className="text-red-500">*</span>
        </label>
        <input
          type="datetime-local"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
          {...register("pickupDateTime")}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Passengers <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
          placeholder="Passengers"
          {...register("passengers")}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Luggage
        </label>
        <input
          type="number"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
          placeholder="Luggage"
          {...register("luggage")}
        />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Flight Number
        </label>
        <input
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
          placeholder="Flight Number (optional)"
          {...register("flightNumber")}
        />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Notes
        </label>
        <textarea
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 min-h-[100px] resize-y"
          placeholder="Notes (optional)"
          {...register("notes")}
        />
      </div>
    </div>
  </div>

  {/* Payment Method */}
<div>
  <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
    <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
    Payment Method
  </h3>
  
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
    <label
      className={`
        relative group border-2 rounded-xl p-4 cursor-pointer
        transition-all duration-300 hover:shadow-lg hover:scale-[1.02]
        flex items-center gap-3
        border-gray-200 hover:border-gray-300 bg-white
      `}
    >
      <input
        type="radio"
        value="PAY_IN_CAR"
        {...register("paymentOption")}
        className="absolute opacity-0"
      />
      <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-gray-400 flex items-center justify-center flex-shrink-0 transition-all duration-300">
        {/* Checkmark will be shown via CSS when checked */}
      </div>
      <div>
        <div className="text-xl">💵</div>
        <div className="text-sm font-medium text-gray-700">Pay in Car</div>
        <div className="text-xs text-gray-400">Cash or card on arrival</div>
      </div>
    </label>

    <label
      className={`
        relative group border-2 rounded-xl p-4 cursor-pointer
        transition-all duration-300 hover:shadow-lg hover:scale-[1.02]
        flex items-center gap-3
        border-gray-200 hover:border-gray-300 bg-white
      `}
    >
      <input
        type="radio"
        value="CARD"
        {...register("paymentOption")}
        className="absolute opacity-0"
      />
      <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-gray-400 flex items-center justify-center flex-shrink-0 transition-all duration-300">
        {/* Checkmark will be shown via CSS when checked */}
      </div>
      <div>
        <div className="text-xl">💳</div>
        <div className="text-sm font-medium text-gray-700">Card Payment</div>
        <div className="text-xs text-gray-400">Card, Apple Pay, Google Pay</div>
      </div>
    </label>

    <label
      className={`
        relative group border-2 rounded-xl p-4 cursor-pointer
        transition-all duration-300 hover:shadow-lg hover:scale-[1.02]
        flex items-center gap-3
        border-gray-200 hover:border-gray-300 bg-white
      `}
    >
      <input
        type="radio"
        value="PAYPAL"
        {...register("paymentOption")}
        className="absolute opacity-0"
      />
      <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-gray-400 flex items-center justify-center flex-shrink-0 transition-all duration-300">
        {/* Checkmark will be shown via CSS when checked */}
      </div>
      <div>
        <div className="text-xl">🅿️</div>
        <div className="text-sm font-medium text-gray-700">PayPal</div>
        <div className="text-xs text-gray-400">Secure online payment</div>
      </div>
    </label>
  </div>
</div>

<style>{`
  /* Style for checked radio buttons */
  input[type="radio"]:checked + div {
    border-color: #3b82f6;
    background-color: #3b82f6;
  }
  
  input[type="radio"]:checked + div::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 8px;
    height: 8px;
    background-color: white;
    border-radius: 50%;
  }
  
  /* Style for selected label */
  input[type="radio"]:checked ~ div {
    /* This targets the div with payment info */
  }
  
  /* We'll use JavaScript to add classes instead */
`}</style>

  {/* Submit Button */}
  <button
    type="submit"
    disabled={!selectedRoute}
    className={`
      w-full px-8 py-4 rounded-lg text-white font-semibold text-lg
      transition-all duration-300
      ${selectedRoute 
        ? "bg-blue-600 hover:bg-blue-700 hover:shadow-lg active:scale-95" 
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