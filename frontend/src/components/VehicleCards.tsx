const vehicles=[

{
name:"Sedan",
capacity:"4 passengers",
description:"Comfortable rides for individuals and small groups"
},


{
name:"SUV",
capacity:"6 passengers",
description:"Extra space for families and luggage"
},


{
name:"Van",
capacity:"8 passengers",
description:"Perfect for larger groups"
}


];


export default function VehicleCards(){

return (

<section className="
py-20
px-10
bg-gray-100
">


<h2 className="
text-4xl
font-bold
text-center
">

Choose Your Vehicle

</h2>


<div className="
grid
md:grid-cols-3
gap-8
mt-10
">


{
vehicles.map((vehicle)=>(

<div
key={vehicle.name}
className="
bg-white
p-8
rounded-xl
shadow
"
>


<h3 className="
text-2xl
font-bold
">

{vehicle.name}

</h3>


<p>
{vehicle.capacity}
</p>


<p className="mt-3">
{vehicle.description}
</p>


</div>


))
}


</div>


</section>

);

}