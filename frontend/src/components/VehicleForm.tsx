import { useState } from "react";

import { createVehicle } from "../api/vehicle";

import { useNotification } from "../context/NotificationContext";

interface Props{
  close:()=>void;
  reload:()=>void;
}

export default function VehicleForm({
  close,
  reload
}:Props){

const {showSuccess,showError}=useNotification();

const [loading,setLoading]=useState(false);

const [form,setForm]=useState({

  make:"",
  model:"",
  year:2025,
  color:"",
  plateNumber:"",
  vehicleType:"SUV",
  passengerCapacity:4,
  luggageCapacity:2

});

function change(
e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>
){

setForm({

...form,

[e.target.name]:

e.target.type==="number"

? Number(e.target.value)

: e.target.value

});

}

async function submit(){

try{

setLoading(true);

await createVehicle(form);

showSuccess(
"Vehicle created successfully"
);

reload();

close();

}catch(error:any){

showError(

error.response?.data?.message ||

"Failed creating vehicle"

);

}finally{

setLoading(false);

}

}

return(

<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

<div className="bg-white rounded-xl p-6 w-[450px] shadow-xl">

<h2 className="text-2xl font-bold mb-5">

Add Vehicle

</h2>

<input
name="make"
placeholder="Make"
className="w-full border p-3 rounded-lg mb-3"
value={form.make}
onChange={change}
/>

<input
name="model"
placeholder="Model"
className="w-full border p-3 rounded-lg mb-3"
value={form.model}
onChange={change}
/>

<input
name="year"
type="number"
className="w-full border p-3 rounded-lg mb-3"
value={form.year}
onChange={change}
/>

<input
name="color"
placeholder="Color"
className="w-full border p-3 rounded-lg mb-3"
value={form.color}
onChange={change}
/>

<input
name="plateNumber"
placeholder="Plate Number"
className="w-full border p-3 rounded-lg mb-3"
value={form.plateNumber}
onChange={change}
/>

<select
name="vehicleType"
className="w-full border p-3 rounded-lg mb-3"
value={form.vehicleType}
onChange={change}
>

<option value="SEDAN">SEDAN</option>
<option value="SUV">SUV</option>
<option value="HIGHLANDER">HIGHLANDER</option>
<option value="VAN">VAN</option>

</select>

<input
name="passengerCapacity"
type="number"
className="w-full border p-3 rounded-lg mb-3"
value={form.passengerCapacity}
onChange={change}
/>

<input
name="luggageCapacity"
type="number"
className="w-full border p-3 rounded-lg"
value={form.luggageCapacity}
onChange={change}
/>

<div className="flex gap-3 mt-6">

<button
onClick={close}
className="flex-1 border py-2 rounded-lg"
>

Cancel

</button>

<button
onClick={submit}
disabled={loading}
className="flex-1 bg-black text-white py-2 rounded-lg"
>

{loading ? "Saving..." : "Create"}

</button>

</div>

</div>

</div>

);

}