import { useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function PaymentSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("Processing payment...");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const captured = useRef(false);

  useEffect(() => {
    async function capturePayment() {
      if (captured.current) return;
      captured.current = true;

      const orderId = params.get("token");

      if (!orderId) {
        setStatus("Invalid payment request");
        setIsError(true);
        return;
      }

      // Start timer
      const timerInterval = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);

      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) return prev;
          return prev + 10;
        });
      }, 400);

      try {
        const response = await api.post("/payments/paypal/capture", {
          orderId
        });

        clearInterval(timerInterval);
        clearInterval(progressInterval);
        setProgress(100);

        if (response.data?.message === "Payment already completed") {
          setStatus("Payment already completed");
          setIsSuccess(true);
          return;
        }

        setStatus("Payment successful");
        setIsSuccess(true);

      } catch (error: any) {
        console.error("PayPal capture error:", error.response?.data || error);
        setStatus(error.response?.data?.message || "Payment processing failed");
        setIsError(true);
        clearInterval(timerInterval);
        clearInterval(progressInterval);
      }
    }

    capturePayment();
  }, [params]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 py-8">
      {/* Main Card */}
      <div
        className={`
          relative bg-white rounded-2xl shadow-xl p-8 sm:p-10 max-w-md w-full
          transition-all duration-500
          ${isSuccess ? 'border-l-4 border-green-500' : ''}
          ${isError ? 'border-l-4 border-red-500' : ''}
          ${!isSuccess && !isError ? 'border-l-4 border-blue-500' : ''}
        `}
      >
        {/* Logo/Brand */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 text-gray-700 font-semibold text-lg">
            <span>NovaRide</span>
            <span className="text-gray-300">|</span>
            <span className="text-sm font-normal text-gray-500">Payment</span>
          </div>
        </div>

        {/* Status Icon */}
        <div className="flex justify-center mb-6">
          <div className={`
            w-20 h-20 rounded-full flex items-center justify-center
            ${isSuccess ? 'bg-green-50' : ''}
            ${isError ? 'bg-red-50' : ''}
            ${!isSuccess && !isError ? 'bg-blue-50' : ''}
          `}>
            {isSuccess && (
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {isError && (
              <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
            {!isSuccess && !isError && (
              <svg className="w-10 h-10 text-blue-500 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            )}
          </div>
        </div>

        {/* Title */}
        <h2 className={`
          text-xl font-semibold text-center mb-2
          ${isSuccess ? 'text-green-700' : ''}
          ${isError ? 'text-red-700' : ''}
          ${!isSuccess && !isError ? 'text-gray-800' : ''}
        `}>
          {status}
        </h2>

        {/* Processing Status */}
        {!isSuccess && !isError && (
          <>
            <p className="text-sm text-gray-500 text-center mb-4">
              Please wait while we confirm your payment with PayPal
            </p>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden mb-2">
              <div 
                className="h-full bg-blue-600 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            <div className="flex justify-between text-xs text-gray-400">
              <span>Processing</span>
              <span>{elapsedTime}s</span>
            </div>
          </>
        )}

        {/* Success Message */}
        {isSuccess && (
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">
              Your payment has been processed successfully.
            </p>
            <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500 mb-4">
              <span className="font-medium">Confirmation sent to:</span> your registered email
            </div>
          </div>
        )}

        {/* Error Message */}
        {isError && (
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">
              We couldn't process your payment. Please try again or contact support.
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2.5 mt-6">
          {isSuccess && (
            <button
              onClick={() => navigate("/bookings")}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200"
            >
              View My Bookings
            </button>
          )}

          {(isSuccess || isError) && (
            <button
              onClick={() => navigate("/")}
              className="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-lg border border-gray-200 transition-colors duration-200"
            >
              {isSuccess ? 'Return to Home' : 'Try Again'}
            </button>
          )}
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
          <span>Secure transaction • Powered by PayPal</span>
        </div>
      </div>
    </div>
  );
}