import type { RouteFare } from "../types/routeFare";
import { useState } from "react";
interface Props {
  route: RouteFare;
  selected: boolean;
  onSelect: () => void;
}

export default function RouteCard({
  route,
  selected,
  onSelect
}: Props) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative cursor-pointer rounded-md p-2 sm:p-2.5 transition-all duration-200
        ${selected 
          ? "bg-gradient-to-br from-blue-50 to-indigo-50/50 border-blue-500 shadow-sm shadow-blue-500/10 ring-1 ring-blue-500 ring-offset-1" 
          : `bg-white border-gray-200 hover:border-gray-300 hover:shadow-md hover:shadow-gray-100/50 ${isHovered ? 'scale-[1.01]' : 'scale-100'}`
        }
        border
        transform
      `}
    >
      {/* Selected Badge - Smaller */}
      {selected && (
        <div className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full p-0.5 shadow-sm shadow-blue-500/30 animate-pop-in">
          <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      {/* Route Visualization - Compact */}
      <div className="flex items-start gap-1 sm:gap-1.5 mb-1 sm:mb-1.5">
        <div className="flex-shrink-0 mt-0.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-sm shadow-green-500/30"></div>
          <div className={`w-0.5 h-4 sm:h-5 mx-auto my-0.5 transition-colors duration-200 ${
            selected ? "bg-blue-400" : "bg-gray-300"
          }`}></div>
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-sm shadow-red-500/30"></div>
        </div>
        <div className="flex-1 min-w-0">
          <div>
            <p className="text-[7px] sm:text-[8px] font-medium text-gray-400 uppercase tracking-wider">Pickup</p>
            <h3 className="text-[10px] sm:text-[11px] font-semibold text-gray-900 truncate">
              {route.pickupAddress}
            </h3>
          </div>
          <div className="mt-0.5 sm:mt-1">
            <p className="text-[7px] sm:text-[8px] font-medium text-gray-400 uppercase tracking-wider">Destination</p>
            <h3 className="text-[10px] sm:text-[11px] font-semibold text-gray-900 truncate">
              {route.destinationAddress}
            </h3>
          </div>
        </div>
      </div>

      {/* Divider with arrow - Compact */}
      <div className="relative my-1 sm:my-1.5">
        <div className="absolute inset-0 flex items-center">
          <div className={`w-full border-t transition-colors duration-200 ${
            selected ? "border-blue-200" : "border-gray-200"
          }`}></div>
        </div>
        <div className="relative flex justify-center">
          <div className={`px-1 sm:px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-medium transition-all duration-200 ${
            selected 
              ? "bg-blue-100 text-blue-700" 
              : "bg-gray-100 text-gray-500"
          }`}>
            <span className="flex items-center gap-0.5">
              <svg className="w-1.5 h-1.5 sm:w-2 sm:h-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              <span className="hidden xs:inline text-[7px] sm:text-[8px]">Route</span>
              <span className="xs:hidden">→</span>
            </span>
          </div>
        </div>
      </div>

      {/* Fare and Status - Compact */}
      <div className="flex items-center justify-between mt-1 sm:mt-1.5 pt-1 sm:pt-1.5 border-t border-gray-100">
        <div>
          <p className="text-[7px] sm:text-[8px] font-medium text-gray-400 uppercase tracking-wider">Fare</p>
          <p className={`text-xs sm:text-sm font-bold transition-colors duration-200 ${
            selected ? "text-blue-600" : "text-green-600"
          }`}>
            ${route.fare} <span className="text-[7px] sm:text-[8px] font-normal text-gray-400">CAD</span>
          </p>
        </div>
        
        <div className="flex items-center gap-0.5 sm:gap-1">
          <div className={`px-1 sm:px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-medium transition-all duration-200 ${
            selected
              ? "bg-blue-100 text-blue-700"
              : "bg-gray-100 text-gray-600"
          }`}>
            <span className="hidden xs:inline">{selected ? "✓ Selected" : "Select"}</span>
            <span className="xs:hidden">{selected ? "✓" : ""}</span>
          </div>
          
          {selected && (
            <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
          )}
        </div>
      </div>

      {/* Hover Gradient Overlay */}
      {!selected && (
        <div className="absolute inset-0 rounded-md bg-gradient-to-br from-blue-50/0 to-indigo-50/0 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none"></div>
      )}

      <style>{`
        @keyframes pop-in {
          0% { transform: scale(0); opacity: 0; }
          80% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        
        .animate-pop-in {
          animation: pop-in 0.2s ease-out;
        }

        /* Extra small screens (phones) */
        @media (max-width: 480px) {
          .xs\\:inline {
            display: inline !important;
          }
          .xs\\:hidden {
            display: none !important;
          }
        }

        @media (min-width: 481px) {
          .xs\\:inline {
            display: none !important;
          }
          .xs\\:hidden {
            display: inline !important;
          }
        }
      `}</style>
    </div>
  );
}