import {
 useState
} from "react";


import {
 refundPayment
} from "../../api/payment";
import {
  useNotification
} from "../../context/NotificationContext";



interface Props {

 booking:any;

 close:()=>void;

 reload:()=>void;

}



export default function RefundPaymentModal({

 booking,

 close,

 reload

}:Props){

const {
  showSuccess,
  showError
}=useNotification();


const [
loading,
setLoading
]=useState(false);





async function submit(){


if(!booking?.id){

return;

}



try{


setLoading(true);



await refundPayment(
 booking.id
);





showSuccess(
"Payment refunded successfully"
);



reload();

close();



}catch(error:any){


console.error(
error
);




showError(
error.response?.data?.message ||

"Refund failed"
);


}finally{


setLoading(false);


}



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
rounded-xl
p-6
w-96
shadow-xl
"

>


<h2

className="
text-xl
font-bold
mb-4
"

>

Refund Payment

</h2>





<p>

Are you sure you want to refund this payment?

</p>



<div

className="
mt-4
bg-gray-100
p-3
rounded-lg
"

>


<p>

<strong>
Booking:
</strong>

{" "}

{booking.bookingReference}

</p>


<p>

<strong>
Customer:
</strong>

{" "}

{booking.customerName}

</p>


<p>

<strong>
Amount:
</strong>

{" "}

{booking.estimatedFare} CAD

</p>


</div>






<div

className="
flex
gap-3
mt-5
"

>


<button

onClick={close}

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

disabled={loading}

className="
flex-1
bg-red-600
text-white
py-2
rounded-lg
"

>


{
loading

?

"Refunding..."

:

"Confirm Refund"

}


</button>






</div>





</div>


</div>

);


}