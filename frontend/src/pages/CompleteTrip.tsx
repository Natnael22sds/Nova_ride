import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function CompleteTrip() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    async function complete() {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) return prev;
          return prev + 10;
        });
      }, 200);

      try {
        const response = await api.get(`/bookings/complete/${token}`);
        setSuccess(true);
        setMessage(response.data.message || "Trip completed successfully 🚕");
        clearInterval(progressInterval);
        setProgress(100);
      } catch (error: any) {
        console.error(error);
        setSuccess(false);
        setMessage(error.response?.data?.message || "Unable to complete trip");
        clearInterval(progressInterval);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      complete();
    }
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50/30 px-4 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl animate-float-slower"></div>
        </div>

        <div className="relative z-10 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-10 text-center max-w-md w-full border border-white/20">
          {/* Spinner */}
          <div className="relative inline-block mb-6">
            <div className="w-20 h-20 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl">🚕</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Completing Trip...
          </h2>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-400 mt-2">Please wait while we finalize your trip</p>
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
          .animate-float-slow {
            animation: float-slow 8s ease-in-out infinite;
          }
          .animate-float-slower {
            animation: float-slower 10s ease-in-out infinite;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50/30 px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-400/5 rounded-full blur-3xl animate-pulse-slow"></div>
        
        {/* Floating Decorations */}
        {success && (
          <>
            <div className="absolute top-10 left-10 text-4xl animate-float-slow">🎉</div>
            <div className="absolute top-20 right-20 text-3xl animate-float-slower">✨</div>
            <div className="absolute bottom-20 left-1/4 text-4xl animate-float-slow">🎊</div>
            <div className="absolute bottom-10 right-1/4 text-3xl animate-float-slower">⭐</div>
            <div className="absolute top-1/2 left-10 text-3xl animate-float-slow">🚕</div>
            <div className="absolute top-1/2 right-10 text-3xl animate-float-slower">✅</div>
          </>
        )}
      </div>

      <div className={`
        relative z-10 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 sm:p-10 text-center max-w-md w-full
        border border-white/20
        transition-all duration-700
        ${success ? 'border-green-500/20' : 'border-red-500/20'}
      `}>
        {/* Icon Circle */}
        <div className="relative inline-block mb-6">
          <div className={`
            w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center mx-auto shadow-lg
            ${success 
              ? 'bg-gradient-to-br from-green-100 to-emerald-100 shadow-green-500/10' 
              : 'bg-gradient-to-br from-red-100 to-orange-100 shadow-red-500/10'
            }
          `}>
            <div className="relative">
              {success ? (
                <span className="text-5xl sm:text-6xl">✅</span>
              ) : (
                <span className="text-5xl sm:text-6xl">❌</span>
              )}
              {/* Animated Ring */}
              <div className={`
                absolute inset-0 rounded-full border-4 
                ${success ? 'border-green-500/20' : 'border-red-500/20'} 
                animate-ping-slow
              `}></div>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className={`
          inline-flex items-center gap-2 backdrop-blur-sm border rounded-full px-4 py-1.5 mb-5
          ${success 
            ? 'bg-green-50/80 border-green-200/50' 
            : 'bg-red-50/80 border-red-200/50'
          }
        `}>
          <span className="relative flex h-2 w-2">
            <span className={`
              animate-ping absolute inline-flex h-full w-full rounded-full opacity-75
              ${success ? 'bg-green-400' : 'bg-red-400'}
            `}></span>
            <span className={`
              relative inline-flex rounded-full h-2 w-2
              ${success ? 'bg-green-500' : 'bg-red-500'}
            `}></span>
          </span>
          <span className={`
            text-sm font-medium
            ${success ? 'text-green-700' : 'text-red-700'}
          `}>
            {success ? 'Trip Completed' : 'Completion Failed'}
          </span>
        </div>

        {/* Title */}
        <h1 className={`
          text-2xl sm:text-3xl font-bold mb-3
          ${success ? 'text-green-600' : 'text-red-600'}
        `}>
          {success ? "Trip Completed Successfully!" : "Unable to Complete Trip"}
        </h1>

        {/* Message Card */}
        <div className={`
          rounded-2xl p-5 mb-6 border
          ${success 
            ? 'bg-gradient-to-br from-green-50 to-emerald-50/50 border-green-100/50' 
            : 'bg-gradient-to-br from-red-50 to-orange-50/50 border-red-100/50'
          }
        `}>
          <p className="text-gray-700 leading-relaxed">
            {message}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {success ? (
            <button
              onClick={() => navigate("/")}
              className="w-full relative group bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 text-white px-6 py-3.5 rounded-2xl font-semibold shadow-lg shadow-green-600/20 hover:shadow-2xl hover:shadow-green-600/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Return to Home
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-emerald-500 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"></div>
            </button>
          ) : (
            <>
              <button
                onClick={() => window.location.reload()}
                className="w-full relative group bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-6 py-3.5 rounded-2xl font-semibold shadow-lg shadow-blue-600/20 hover:shadow-2xl hover:shadow-blue-600/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Try Again
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"></div>
              </button>
              
              <button
                onClick={() => navigate("/")}
                className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 px-6 py-3 rounded-2xl font-medium transition-all duration-200 hover:shadow-md border border-gray-200/50"
              >
                Go to Home
              </button>
            </>
          )}
        </div>

        {/* Close Window Note */}
        <p className="mt-6 text-xs text-gray-400 flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          You can safely close this window
        </p>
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