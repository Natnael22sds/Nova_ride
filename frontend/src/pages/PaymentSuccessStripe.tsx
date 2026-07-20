import { useNavigate } from "react-router-dom";

export default function PaymentSuccessStripe() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center">

        {/* Success Icon */}

        <div className="flex justify-center mb-6">

          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">

            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >

              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />

            </svg>

          </div>

        </div>

        {/* Title */}

        <h1 className="text-2xl font-bold text-green-700">

          Payment Successful 🎉

        </h1>

        <p className="mt-4 text-gray-600">

          Thank you for choosing <strong>NovaRide</strong>.

        </p>

        <p className="mt-2 text-gray-600">

          Your payment has been confirmed successfully.

        </p>

        <p className="mt-2 text-gray-600">

          We've emailed your booking confirmation and our dispatcher
          will continue processing your reservation.

        </p>

        {/* Security */}

        <div className="mt-6 bg-green-50 border border-green-100 rounded-lg p-4">

          <p className="text-sm text-green-700">

            ✓ Payment securely processed with Stripe

          </p>

        </div>

        {/* Buttons */}

        <div className="mt-8 space-y-3">

          <button

            onClick={() => navigate("/")}

            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition"

          >

            Return Home

          </button>

        </div>

      </div>

    </div>

  );

}