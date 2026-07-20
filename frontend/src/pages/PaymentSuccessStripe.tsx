import { useNavigate } from "react-router-dom";

export default function PaymentSuccessStripe() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 py-8">
      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-10 max-w-md w-full border-l-4 border-green-500">
        {/* Logo/Brand */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 text-gray-700 font-semibold text-lg">
            <span>NovaRide</span>
            <span className="text-gray-300">|</span>
            <span className="text-sm font-normal text-gray-500">Payment</span>
          </div>
        </div>

        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center">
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
        <h2 className="text-xl font-semibold text-center text-green-700 mb-2">
          Payment Successful
        </h2>

        <p className="text-sm text-gray-600 text-center mb-4">
          Thank you for choosing <strong>NovaRide</strong>.
        </p>

        {/* Message Card */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50/50 rounded-2xl p-5 mb-6 border border-green-100/50">
          <p className="text-gray-700 leading-relaxed text-center">
            Your payment has been confirmed successfully.
            <span className="block mt-2 text-sm text-gray-600">
              We've emailed your booking confirmation and our dispatcher
              will continue processing your reservation.
            </span>
          </p>
        </div>

        {/* Security Badge */}
        <div className="mb-6 flex items-center justify-center gap-2 text-xs text-gray-500 bg-green-50 border border-green-100 rounded-lg p-3">
          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>✓ Payment securely processed with Stripe</span>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <button
            onClick={() => navigate("/")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200"
          >
            Return Home
          </button>

          <button
            onClick={() => navigate("/")}
            className="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-lg border border-gray-200 transition-colors duration-200"
          >
            View My Bookings
          </button>
        </div>

        {/* Footer Links */}
        <div className="mt-6 pt-4 border-t border-gray-100 flex justify-center gap-4 text-xs text-gray-400">
          <button className="hover:text-gray-600 transition-colors">Help</button>
          <span className="text-gray-200">|</span>
          <button className="hover:text-gray-600 transition-colors">Privacy</button>
          <span className="text-gray-200">|</span>
          <button className="hover:text-gray-600 transition-colors">Terms</button>
        </div>

        {/* Security Badge */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>Secure transaction • Powered by Stripe</span>
        </div>
      </div>
    </div>
  );
}