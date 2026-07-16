import { useNavigate } from "react-router-dom";


export default function PaymentCancel(){


  const navigate =
    useNavigate();



  return (


    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gray-100
      px-5
      "
    >


      <div
        className="
        bg-white
        shadow
        rounded-xl
        p-10
        text-center
        max-w-md
        "
      >


        <h1
          className="
          text-3xl
          font-bold
          text-red-600
          mb-5
          "
        >

          Payment Cancelled ❌

        </h1>



        <p
          className="
          text-gray-600
          mb-8
          "
        >

          Your PayPal payment was cancelled.
          Your booking is still saved, but payment
          has not been completed.

        </p>



        <button

          onClick={() =>
            navigate("/")
          }

          className="
          bg-black
          text-white
          px-6
          py-3
          rounded-lg
          hover:opacity-80
          "

        >

          Return to Booking

        </button>



      </div>


    </div>


  );

}