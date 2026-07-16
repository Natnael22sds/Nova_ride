import {
Link
} from "react-router-dom";

export default function Navbar(){

return (

<nav className="
w-full
px-8
py-5
flex
justify-between
items-center
bg-white
shadow-sm
">


<h1 className="
text-2xl
font-bold
">
NovaRide 🚕
</h1>


<div className="
space-x-8
">

<a>
Home
</a>

<a>
Services
</a>

<a>
Vehicles
</a>

<a>
Contact
</a>


<Link
  to="/booking"
  className="
  bg-black
  text-white
  px-5
  py-2
  rounded-lg
  "
>
  Book Now
</Link>


</div>


</nav>

);

}