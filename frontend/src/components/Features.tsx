const features=[

"Licensed professional drivers",

"24/7 airport transportation",

"Comfortable and clean vehicles",

"Transparent pricing",

"Reliable booking system",

"Safe and secure payments"

];


export default function Features(){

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

Why Choose NovaRide?

</h2>


<div className="
grid
md:grid-cols-3
gap-6
mt-10
">


{
features.map((feature)=>(

<div
key={feature}
className="
bg-white
p-6
rounded-xl
shadow
"
>

<p className="
font-semibold
">

✓ {feature}

</p>


</div>

))
}


</div>


</section>

);

}