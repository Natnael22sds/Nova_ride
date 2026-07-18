import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PaymentCancel() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50/30 px-4 sm:px-6 py-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-red-400/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-400/5 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-yellow-400/5 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      {/* Main Card */}
      <div
        className={`
          relative z-10 bg-white rounded-3xl shadow-2xl p-8 sm:p-10 md:p-12 text-center max-w-md w-full
          transition-all duration-700 transform
          ${isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10'}
        `}
      >
        {/* Icon Circle */}
        <div className="relative inline-block mb-6">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center mx-auto shadow-lg shadow-red-500/10">
            <div className="relative">
              <span className="text-5xl sm:text-6xl">❌</span>
              {/* Animated Ring */}
              <div className="absolute inset-0 rounded-full border-4 border-red-500/20 animate-ping-slow"></div>
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-red-600 via-orange-600 to-red-600 bg-clip-text text-transparent mb-3">
          Payment Cancelled
        </h1>

        {/* Subtitle */}
        <div className="inline-flex items-center gap-2 bg-red-50/80 backdrop-blur-sm border border-red-200/50 rounded-full px-4 py-1.5 mb-5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-sm font-medium text-red-700">Transaction Cancelled</span>
        </div>

        {/* Message */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50/50 rounded-2xl p-5 mb-6 border border-red-100/50">
          <p className="text-gray-700 leading-relaxed">
            Your PayPal payment was cancelled.
            <span className="block mt-2 text-sm text-gray-600">
              Your booking is still saved, but payment has not been completed.
            </span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate("/")}
            className="w-full relative group bg-gradient-to-r from-red-600 via-orange-600 to-red-600 text-white px-6 py-3.5 rounded-2xl font-semibold shadow-lg shadow-red-600/20 hover:shadow-2xl hover:shadow-red-600/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a2 2 0 012 2v2m-6 4h10m-4-4h4M3 10l4-4m-4 4l4 4" />
              </svg>
              Return to Booking
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"></div>
          </button>

          <button
            onClick={() => navigate(-1)}
            className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 px-6 py-3 rounded-2xl font-medium transition-all duration-200 hover:shadow-md border border-gray-200/50"
          >
            Go Back
          </button>
        </div>

        {/* Help Section */}
        <div className="mt-6 pt-6 border-t border-gray-100">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Need help? Contact our support team</span>
          </div>
          <button className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200">
            support@novaride.com
          </button>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-red-400/10 to-orange-400/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-yellow-400/10 to-red-400/10 rounded-full blur-2xl"></div>
      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(30px, -30px); }
        }
        
        @keyframes float-slower {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(-30px, 30px); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1) translate(-50%, -50%); opacity: 0.3; }
          50% { transform: scale(1.2) translate(-50%, -50%); opacity: 0.5; }
        }
        
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        
        .animate-float-slower {
          animation: float-slower 10s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 12s ease-in-out infinite;
        }
        
        .animate-ping-slow {
          animation: ping-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}