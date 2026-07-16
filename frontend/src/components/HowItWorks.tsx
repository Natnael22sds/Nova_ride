const steps = [

{
number:"01",
title:"Book Your Ride",
description:
"Enter your pickup, destination, travel date, and passenger details."
},


{
number:"02",
title:"Driver Assignment",
description:
"Our dispatcher assigns the best available driver and vehicle."
},


{
number:"03",
title:"Enjoy Your Trip",
description:
"Your professional driver arrives and takes you safely to your destination."
}

];


export default function HowItWorks(){

return (

<section className="
py-20
px-10
">

<h2 className="
text-4xl
font-bold
text-center
">

How NovaRide Works

</h2>


<div className="
grid
md:grid-cols-3
gap-8
mt-12
">


{
steps.map((step)=>(

<div
key={step.number}
className="
text-center
p-8
rounded-xl
shadow
"
>


<div className="
text-4xl
font-bold
"
>
{step.number}
</div>


<h3 className="
text-2xl
font-bold
mt-4
">

{step.title}

</h3>


<p className="
mt-3
text-gray-600
">

{step.description}

</p>


</div>


))
}


</div>


</section>

);

}