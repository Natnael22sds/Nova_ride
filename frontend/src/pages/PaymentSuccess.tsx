import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";


export default function PaymentSuccess(){


  const [params] =
    useSearchParams();


  const [status,setStatus] =
    useState(
      "Processing payment..."
    );


  const captured =
    useRef(false);



  useEffect(()=>{


    async function capturePayment(){


      // Prevent duplicate calls
      if(captured.current){
        return;
      }


      captured.current = true;



      const orderId =
        params.get("token");



      if(!orderId){


        setStatus(
          "Invalid PayPal payment"
        );


        return;

      }




      try{


        const response =
          await api.post(
            "/payments/paypal/capture",
            {
              orderId
            }
          );



        console.log(
          "PayPal capture response:",
          response.data
        );



        if(
          response.data?.message ===
          "Payment already completed"
        ){

          setStatus(
            "Payment already completed ✅"
          );

          return;

        }




        setStatus(
          "Payment successful 🎉"
        );



      }catch(error:any){


        console.error(
          "PayPal capture error:",
          error.response?.data ||
          error
        );



        setStatus(
          error.response?.data?.message ||
          "Payment processing failed"
        );


      }


    }



    capturePayment();



  },[params]);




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
        shadow
        rounded-xl
        p-10
        text-center
        "
      >


        <h1
          className="
          text-3xl
          font-bold
          "
        >

          {status}

        </h1>


      </div>


    </div>


  );


}