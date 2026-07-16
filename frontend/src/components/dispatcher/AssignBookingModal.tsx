import {
  useState
} from "react";


import {
  assignBooking
} from "../../api/assignment";



interface Props {

  bookingId:string;

  drivers:any[];

  vehicles:any[];

  close:()=>void;

  reload:()=>void;

}




export default function AssignBookingModal({

  bookingId,

  drivers,

  vehicles,

  close,

  reload

}: Props) {



const [
driverId,
setDriverId
] = useState("");



const [
vehicleId,
setVehicleId
] = useState("");



const [
loading,
setLoading
] = useState(false);







async function submit(){


if(
!driverId ||
!vehicleId
){

return;

}




try{


setLoading(true);



await assignBooking(

  bookingId,

  driverId,

  vehicleId

);




alert(
"Driver assigned successfully"
);



reload();

close();




}catch(error:any){


console.error(
"Assignment failed:",
error
);



alert(

error.response?.data?.message ||

"Assignment failed"

);



}finally{


setLoading(false);


}


}







function handleClose(){


setDriverId("");

setVehicleId("");

close();


}







return (

<div

className="
fixed
inset-0
bg-black/50
flex
items-center
justify-center
z-50
"

>


<div

className="
bg-white
p-6
rounded-xl
w-96
shadow-xl
"

>


<h2

className="
text-2xl
font-bold
mb-5
"

>

Assign Trip

</h2>






<select

className="
w-full
border
p-3
rounded-lg
mb-4
"

value={driverId}

onChange={
e=>setDriverId(
e.target.value
)
}

>


<option value="">

Select Driver

</option>



{

drivers.map(driver=>(


<option

key={driver.id}

value={driver.id}

>


{

driver.user?.fullName ||

"Unknown Driver"

}


</option>


))


}



</select>








<select

className="
w-full
border
p-3
rounded-lg
mb-5
"

value={vehicleId}

onChange={
e=>setVehicleId(
e.target.value
)
}

>


<option value="">

Select Vehicle

</option>



{

vehicles.map(vehicle=>(


<option

key={vehicle.id}

value={vehicle.id}

>


{

vehicle.make && vehicle.model

?

`${vehicle.make} ${vehicle.model}`

:

vehicle.type || "Vehicle"

}


{" - "}


{

vehicle.plateNumber

}



</option>


))


}



</select>







<div

className="
flex
gap-3
"

>



<button

onClick={handleClose}

disabled={loading}

className="
flex-1
border
py-2
rounded-lg
"

>

Cancel

</button>







<button

onClick={submit}

disabled={
!driverId ||
!vehicleId ||
loading
}

className="
flex-1
bg-black
text-white
py-2
rounded-lg
disabled:opacity-50
"

>


{

loading

?

"Assigning..."

:

"Assign"

}



</button>





</div>






</div>


</div>


);


}