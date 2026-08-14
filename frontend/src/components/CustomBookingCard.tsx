// CustomBookingCard.tsx
export default function CustomBookingCard() {
  function contactUs() {
    window.location.href =
      "mailto:novaridecustomerservice@gmail.com?subject=Custom Booking Request&body=Hello NovaRide,%0A%0AI would like to request a custom booking.%0A%0APickup Location:%0ADestination:%0APick-up Date & Time:%0ANumber of Passengers:%0ANumber of Luggage:%0APreferred Vehicle:%0AFlight Number (if applicable):%0APhone Number:%0AAdditional Details:%0A";
  }

  return (
    <div className="mb-8 p-4 sm:p-6 bg-gradient-to-br from-purple-50 to-blue-50/30 rounded-xl border border-purple-100">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">✉️</span>
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-800">
              Need a Custom Booking?
            </h3>
            <p className="text-sm text-gray-500">
              Special requirements? Contact us directly
            </p>
          </div>
        </div>
        <button
          onClick={contactUs}
          className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium rounded-lg transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 whitespace-nowrap"
        >
          Request Custom Booking
        </button>
      </div>
    </div>
  );
}