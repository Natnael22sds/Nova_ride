import {
  useEffect,
  useState
} from "react";

import {
  useParams
} from "react-router-dom";

import api from "../api/axios";


export default function CompleteTrip(){

const {
 token
} = useParams();


const [
loading,
setLoading
] = useState(true);


const [
message,
setMessage
] = useState("");

const [
success,
setSuccess
] = useState(false);




useEffect(()=>{


async function complete(){


try{


const response =
 await api.get(
  `/bookings/complete/${token}`
 );


setSuccess(true);


setMessage(
 response.data.message ||
 "Trip completed successfully 🚕"
);



}catch(error:any){


console.error(error);


setSuccess(false);


setMessage(

 error.response?.data?.message ||

 "Unable to complete trip"

);



}finally{


setLoading(false);


}


}


if(token){

complete();

}


},[token]);





if(loading){

return (

<div
className="
min-h-screen
flex
items-center
justify-center
"
>

<h2
className="
text-xl
font-semibold
"
>

Completing trip...

</h2>


</div>

);

}





return (

<div

className="
min-h-screen
flex
items-center
justify-center
bg-gray-100
"

>


<div

className="
bg-white
p-8
rounded-xl
shadow-lg
text-center
max-w-md
"

>


<h1

className="
text-3xl
font-bold
mb-4
"

>

{
success
?
"✅ Completed"
:
"❌ Failed"
}

</h1>



<p

className="
text-gray-600
"

>

{message}

</p>



<p

className="
mt-5
text-sm
text-gray-500
"

>

You can close this window.

</p>



</div>


</div>

);


}