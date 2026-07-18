import {
  createContext,
  useContext,
  useState
} from "react";

import type {
  ReactNode
} from "react";

type NotificationType =
  | "success"
  | "error"
  | "info";

interface Notification {
  id: number;
  message: string;
  type: NotificationType;
}

interface ContextType {
  showSuccess: (message: string) => void;
  showError: (message: string) => void;
  showInfo: (message: string) => void;
}

const NotificationContext = createContext<ContextType | null>(null);

export function NotificationProvider({
  children
}: {
  children: ReactNode;
}) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  function showNotification(
    message: string,
    type: NotificationType
  ) {
    const id = Date.now();

    setNotifications((prev) => [
      ...prev,
      {
        id,
        message,
        type
      }
    ]);

    setTimeout(() => {
      setNotifications((prev) =>
        prev.filter(item => item.id !== id)
      );
    }, 4000);
  }

  function showSuccess(message: string) {
    showNotification(message, "success");
  }

  function showError(message: string) {
    showNotification(message, "error");
  }

  function showInfo(message: string) {
    showNotification(message, "info");
  }

  return (
    <NotificationContext.Provider
      value={{
        showSuccess,
        showError,
        showInfo
      }}
    >
      {children}

      {/* Notification Container */}
      <div
        className="
          fixed 
          top-4 sm:top-5 
          right-3 sm:right-5 
          z-[100] 
          space-y-2 sm:space-y-3
          w-[calc(100%-24px)] sm:w-auto
          max-w-[400px]
          pointer-events-none
        "
      >
        {notifications.map((notification, index) => (
          <div
            key={notification.id}
            className={`
              relative
              pointer-events-auto
              px-4 sm:px-5 
              py-3 sm:py-4 
              rounded-xl 
              shadow-xl
              text-white
              w-full
              transform
              transition-all 
              duration-500 
              ease-out
              animate-slide-in
              ${notification.type === "success"
                ? "bg-gradient-to-r from-green-500 to-emerald-600 shadow-green-500/30"
                : notification.type === "error"
                ? "bg-gradient-to-r from-red-500 to-rose-600 shadow-red-500/30"
                : "bg-gradient-to-r from-blue-500 to-indigo-600 shadow-blue-500/30"
              }
            `}
            style={{
              animationDelay: `${index * 100}ms`
            }}
          >
            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-xl overflow-hidden">
              <div 
                className={`
                  h-full 
                  transition-all 
                  duration-[4000ms] 
                  ease-linear
                  ${notification.type === "success"
                    ? "bg-white/40"
                    : notification.type === "error"
                    ? "bg-white/40"
                    : "bg-white/40"
                  }
                `}
                style={{
                  width: '100%',
                  animation: 'shrink 4s linear forwards'
                }}
              />
            </div>

            {/* Close Button */}
            <button
              onClick={() => {
                setNotifications((prev) =>
                  prev.filter(item => item.id !== notification.id)
                );
              }}
              className="
                absolute 
                -top-1.5 -right-1.5 
                sm:-top-2 sm:-right-2
                w-5 h-5 sm:w-6 sm:h-6
                rounded-full 
                bg-white/20 
                hover:bg-white/30 
                backdrop-blur-sm
                flex items-center justify-center
                transition-all duration-200
                hover:scale-110
              "
            >
              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Icon and Content */}
            <div className="flex items-start gap-2 sm:gap-3 pr-4 sm:pr-6">
              {/* Icon */}
              <div className="flex-shrink-0 mt-0.5">
                {notification.type === "success" && (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {notification.type === "error" && (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {notification.type === "info" && (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm sm:text-base">
                  {notification.type === "success"
                    ? "✓ Success"
                    : notification.type === "error"
                    ? "✕ Error"
                    : "ℹ Info"}
                </div>
                <div className="text-xs sm:text-sm text-white/90 break-words">
                  {notification.message}
                </div>
              </div>
            </div>

            {/* Decorative shine */}
            <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full hover:translate-x-full transition-transform duration-700"></div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes slideIn {
          0% {
            transform: translateX(100%) scale(0.8);
            opacity: 0;
          }
          100% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
        }
        
        @keyframes shrink {
          0% {
            width: 100%;
          }
          100% {
            width: 0%;
          }
        }
        
        .animate-slide-in {
          animation: slideIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        }
      `}</style>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useNotification must be used inside NotificationProvider"
    );
  }

  return context;
}