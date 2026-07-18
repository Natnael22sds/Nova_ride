import { useState } from "react";

export default function CustomBookingCard() {
  const [isHovered, setIsHovered] = useState(false);

  function contactUs() {
    window.location.href =
      "mailto:bRoberakaba000@gmail.com?subject=Custom Booking Request&body=Hello NovaRide,%0A%0AI couldn't find my route on your website and would like to request a custom booking.%0A%0APickup Location:%0ADestination:%0APreferred Date:%0ANumber of Passengers:%0AAdditional Details:%0A";
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative
        cursor-pointer
        rounded-md
        p-2 sm:p-2.5
        transition-all
        duration-200
        ${isHovered ? 'scale-[1.01]' : 'scale-100'}
        bg-white
        border
        border-gray-200
        hover:border-blue-400
        hover:shadow-md
        hover:shadow-gray-100/50
        transform
        h-full
        flex
        flex-col
      `}
    >
      {/* Icon - Smaller */}
      <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-50 mx-auto mt-0.5">
        <span className="text-xl sm:text-2xl">📧</span>
      </div>

      {/* Title - Smaller */}
      <h3 className="mt-2 sm:mt-2.5 text-[10px] sm:text-[11px] font-semibold text-center text-gray-900">
        Can't Find Your Route?
      </h3>

      {/* Description - Smaller */}
      <p className="mt-1 sm:mt-1.5 text-[9px] sm:text-[10px] text-gray-600 text-center leading-relaxed flex-1">
        If your destination isn't listed, don't worry.
        Send us your pickup location, destination,
        preferred date and time, and any special
        requirements. Our team will review your request
        and get back to you with a personalized quote.
      </p>

      {/* Button - Smaller */}
      <button
        onClick={contactUs}
        className="
          mt-2 sm:mt-2.5
          w-full
          rounded-lg
          bg-blue-600
          hover:bg-blue-700
          text-white
          font-medium
          text-[9px] sm:text-[10px]
          py-1.5 sm:py-2
          px-3
          transition-colors
          duration-200
        "
      >
        <span className="flex items-center justify-center gap-1.5 sm:gap-2">
          <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Request Custom Route
        </span>
      </button>

      {/* Footer Text - Smaller */}
      <div className="mt-1.5 text-center text-[7px] sm:text-[8px] text-gray-400">
        Opens your email app with a ready-to-send request
      </div>

      {/* Hover Gradient Overlay */}
      <div className="absolute inset-0 rounded-md bg-gradient-to-br from-blue-50/0 to-indigo-50/0 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none"></div>
    </div>
  );
}