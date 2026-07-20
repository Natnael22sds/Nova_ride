import { useEffect } from "react";

export default function CustomBookingCard() {
  function contactUs() {
    window.location.href =
      "mailto:Roberakaba000@gmail.com?subject=Custom Booking Request&body=Hello NovaRide,%0A%0AI couldn't find my route on your website and would like to request a custom booking.%0A%0APickup Location:%0ADestination:%0APreferred Date:%0ANumber of Passengers:%0AAdditional Details:%0A";
  }

  useEffect(() => {
    // Redirect immediately when component mounts
    contactUs();
  }, []);

  // Return nothing or a loading state while redirecting
  return (
    <div className="flex items-center justify-center p-8">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
        <p className="mt-3 text-sm text-gray-600">Opening your email client...</p>
        <p className="mt-1 text-xs text-gray-400">
          If you're not redirected,{' '}
          <button 
            onClick={contactUs} 
            className="text-blue-600 hover:underline font-medium"
          >
            click here
          </button>
        </p>
      </div>
    </div>
  );
}