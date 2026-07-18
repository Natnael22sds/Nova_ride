import {
useEffect,
useState
} from "react";


import {
getVehicles,
updateVehicleStatus
} from "../../api/vehicle";


import type {
Vehicle
} from "../../types/vehicle";



export default function VehiclesPage(){


const [
vehicles,
setVehicles
]=useState<Vehicle[]>([]);



async function load(){

const data =
await getVehicles();

setVehicles(data);

}



useEffect(()=>{

load();

},[]);



return (

<div className="p-6">


<h1 className="text-3xl font-bold mb-6">
Vehicles
</h1>



<table className="w-full bg-white shadow rounded-xl">


<thead>

<tr className="border-b">

<th>
Vehicle
</th>

<th>
Type
</th>

<th>
Plate
</th>

<th>
Driver
</th>

<th>
Status
</th>


</tr>

</thead>



<tbody>


{

vehicles.map(vehicle=>(


<tr
key={vehicle.id}
className="border-b"
>


<td className="p-3">

{
vehicle.make
}
{" "}
{
vehicle.model
}


</td>


<td>

{
vehicle.vehicleType
}

</td>


<td>

{
vehicle.plateNumber
}

</td>


<td>

{

vehicle.driver ?

vehicle.driver.user.fullName

:

"No Driver"

}


</td>



<td>


<select

value={vehicle.status}

onChange={async(e)=>{


await updateVehicleStatus(

vehicle.id,

e.target.value

);


load();


}}


>


<option>
AVAILABLE
</option>

<option>
BUSY
</option>

<option>
MAINTENANCE
</option>

<option>
OFFLINE
</option>


</select>


</td>


</tr>


))


}



</tbody>


</table>


</div>

);


}