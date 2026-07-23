import { useForm } from "react-hook-form";
import CustomBookingCard from "../components/CustomBookingCard";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "../api/axios";
import { useEffect, useState } from "react";
import { getRouteFares } from "../api/routeFare";
import type { RouteFare } from "../types/routeFare";
import { useNavigate } from "react-router-dom";

const bookingSchema = z.object({
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(5),
  pickupDateTime: z.string(),
  passengers: z.coerce.number().min(1),
  luggage: z.coerce.number().optional(),
  flightNumber: z.string().optional(),
  notes: z.string().optional(),
  preferredVehicleType: z.enum(["SEDAN", "SUV", "HIGHLANDER", "VAN"]),
  paymentOption: z.enum(["PAY_IN_CAR", "CARD", "PAYPAL"])
});

type BookingForm = z.input<typeof bookingSchema>;
type BookingData = z.output<typeof bookingSchema>;

export default function Booking() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm<BookingForm, any, BookingData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      paymentOption: "PAY_IN_CAR",
      preferredVehicleType: "SEDAN"
    }
  });

  const [routes, setRoutes] = useState<RouteFare[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<RouteFare | null>(null);
  const [pickupAddress, setPickupAddress] = useState<string>("");
  const [showCustomRoute, setShowCustomRoute] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [pickupSearch, setPickupSearch] = useState<string>("");
  const [destinationSearch, setDestinationSearch] = useState<string>("");
  const [showPickupSuggestions, setShowPickupSuggestions] = useState<boolean>(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState<boolean>(false);

  useEffect(() => {
    async function loadRoutes() {
      try {
        const data = await getRouteFares();
        setRoutes(data);
      } catch (error) {
        console.error(error);
      }
    }
    loadRoutes();
  }, []);

  // Get unique pickup addresses
  const pickupOptions = [...new Set(routes.map(r => r.pickupAddress))].sort();
  
  // Get destinations based on selected pickup
const destinationOptions = [
  ...new Set(
    routes
      .filter(r => r.pickupAddress === pickupAddress)
      .map(r => r.destinationAddress)
  )
];
  // Filter pickup options based on search
  const filteredPickupOptions = pickupOptions.filter(address =>
    address.toLowerCase().includes(pickupSearch.toLowerCase())
  );

  // Filter destination options based on search
  const filteredDestinationOptions = destinationOptions.filter(address =>
    address.toLowerCase().includes(destinationSearch.toLowerCase())
  );

  const handlePickupSelect = (address: string) => {
    setPickupAddress(address);
    setPickupSearch(address);
    setShowPickupSuggestions(false);
    setShowCustomRoute(false);
    setSelectedRoute(null);
    setDestinationSearch("");
    setShowDestinationSuggestions(false);
  };

  const handleDestinationSelect = (address: string) => {
    setDestinationSearch(address);
    setShowDestinationSuggestions(false);

    const route = routes.find(
      (r) => r.pickupAddress === pickupAddress && r.destinationAddress === address
    );

    if (route) {
      setSelectedRoute(route);
    }
  };

  const submit = async (data: BookingData) => {
    if (!selectedRoute) {
      alert("Please select a route");
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post("/bookings", {
        ...data,
        routeFareId: selectedRoute.id
      });
      navigate(`/booking-success/${response.data.data.id}`);
    } catch (error: any) {
      console.error(error.response?.data || error);
      alert(error.response?.data?.message || "Booking failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100/50 p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 rounded-full px-4 py-1.5 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-blue-700">Book Your Ride</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Book Your NovaRide
          </h1>
          <p className="mt-2 text-sm text-gray-500">Choose your route and book your ride in minutes</p>
        </div>

        {/* Route Selection */}
        <div className="mb-8 p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-100">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
            Choose Your Route
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Pickup Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Pickup Location <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  value={pickupSearch}
                  onChange={(e) => {
                    setPickupSearch(e.target.value);
                    setPickupAddress("");
                    setSelectedRoute(null);
                    setShowPickupSuggestions(true);
                    setShowCustomRoute(false);
                    setDestinationSearch("");
                    setShowDestinationSuggestions(false);
                  }}
                  onFocus={() => setShowPickupSuggestions(true)}
                  placeholder="Search pickup location"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white"
                />

                {showPickupSuggestions && (
                  <div className="absolute z-20 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {filteredPickupOptions.length > 0 ? (
                      filteredPickupOptions.map((address) => (
                        <button
                          type="button"
                          key={address}
                          onClick={() => handlePickupSelect(address)}
                          className="w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors"
                        >
                          📍 {address}
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-gray-500">No locations found</div>
                    )}

                    <button
                      type="button"
                    onClick={() => {
                      setPickupAddress("");
                      setPickupSearch("");
                      setSelectedRoute(null);
                      setDestinationSearch("");
                      setShowCustomRoute(true);
                      setShowPickupSuggestions(false);
                      setShowDestinationSuggestions(false);
                    }}
                      className="w-full text-left px-4 py-3 text-blue-600 bg-blue-50 border-t hover:bg-blue-100 transition-colors"
                    >
                      ✉️ Request Custom Route
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Destination Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Destination <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  value={destinationSearch}
                  disabled={!pickupAddress || showCustomRoute}
                  onChange={(e) => {
                    setDestinationSearch(e.target.value);
                    setSelectedRoute(null);
                    setShowDestinationSuggestions(true);
                  }}
                  onFocus={() => setShowDestinationSuggestions(true)}
                  placeholder={
                    pickupAddress
                      ? "Search destination"
                      : "Select pickup first"
                  }
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white disabled:bg-gray-100"
                />

                {showDestinationSuggestions && pickupAddress && (
                  <div className="absolute z-20 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {filteredDestinationOptions.length > 0 ? (
                      filteredDestinationOptions.map((address) => (
                        <button
                          type="button"
                          key={address}
                          onClick={() => handleDestinationSelect(address)}
                          className="w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors"
                        >
                          📍 {address}
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-gray-500">No destinations found</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Selected Route Summary */}
          {selectedRoute && !showCustomRoute && (
            <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50/50 rounded-xl border border-green-200 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    <span className="text-gray-600">From: <span className="font-medium text-gray-900">{selectedRoute.pickupAddress}</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    <span className="text-gray-600">To: <span className="font-medium text-gray-900">{selectedRoute.destinationAddress}</span></span>
                  </div>
                </div>
                <div className="text-right bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-gray-100">
                  <p className="text-xs text-gray-500">Estimated Fare</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${selectedRoute.fare} <span className="text-sm font-normal text-gray-400">CAD</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Custom Route Card */}
          {showCustomRoute && (
            <div className="mt-4 animate-fade-in">
              <CustomBookingCard />
            </div>
          )}
        </div>

        {/* Booking Form */}
        {!showCustomRoute && (
          <form onSubmit={handleSubmit(submit)} className="space-y-6">
            {/* Personal Information */}
            <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-100">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
                Personal Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                    placeholder="Enter your full name"
                    {...register("customerName")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                    placeholder="Enter your email"
                    {...register("customerEmail")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                    placeholder="Enter your phone number"
                    {...register("customerPhone")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Pickup Date & Time <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                    {...register("pickupDateTime")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Passengers <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                    placeholder="Number of passengers"
                    {...register("passengers")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Luggage
                  </label>
                  <input
                    type="number"
                    min="0"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                    placeholder="Number of luggage"
                    {...register("luggage")}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Flight Number
                  </label>
                  <input
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                    placeholder="Enter flight number (optional)"
                    {...register("flightNumber")}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Notes
                  </label>
                  <textarea
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 min-h-[100px] resize-y"
                    placeholder="Any special requests or notes (optional)"
                    {...register("notes")}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Preferred Vehicle Type
                  </label>
                  <select
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                    {...register("preferredVehicleType")}
                  >
                    <option value="SEDAN">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="HIGHLANDER">Highlander</option>
                    <option value="VAN">Van</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-100">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
                Payment Method
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="relative group border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] flex items-center gap-3 border-gray-200 hover:border-gray-300 bg-white">
                  <input
                    type="radio"
                    value="PAY_IN_CAR"
                    {...register("paymentOption")}
                    className="absolute opacity-0 peer"
                  />
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-blue-500 peer-checked:bg-blue-500 flex items-center justify-center flex-shrink-0 transition-all duration-300">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                  <div>
                    <div className="text-xl">💵</div>
                    <div className="text-sm font-medium text-gray-700">Pay in Car</div>
                    <div className="text-xs text-gray-400">Cash or card on arrival</div>
                  </div>
                </label>

                <label className="relative group border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] flex items-center gap-3 border-gray-200 hover:border-gray-300 bg-white">
                  <input
                    type="radio"
                    value="CARD"
                    {...register("paymentOption")}
                    className="absolute opacity-0 peer"
                  />
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-blue-500 peer-checked:bg-blue-500 flex items-center justify-center flex-shrink-0 transition-all duration-300">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                  <div>
                    <div className="text-xl">💳</div>
                    <div className="text-sm font-medium text-gray-700">Card Payment</div>
                    <div className="text-xs text-gray-400">Card, Apple Pay, Google Pay</div>
                  </div>
                </label>

                <label className="relative group border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] flex items-center gap-3 border-gray-200 hover:border-gray-300 bg-white">
                  <input
                    type="radio"
                    value="PAYPAL"
                    {...register("paymentOption")}
                    className="absolute opacity-0 peer"
                  />
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-blue-500 peer-checked:bg-blue-500 flex items-center justify-center flex-shrink-0 transition-all duration-300">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                  <div>
                    <div className="text-xl">🅿️</div>
                    <div className="text-sm font-medium text-gray-700">PayPal</div>
                    <div className="text-xs text-gray-400">Secure online payment</div>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!selectedRoute || isLoading}
              className={`w-full px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all duration-300 ${
                selectedRoute && !isLoading
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-xl hover:shadow-blue-500/25 hover:scale-[1.02] active:scale-95" 
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                selectedRoute ? "Confirm Booking" : "Select a route to continue"
              )}
            </button>
          </form>
        )}
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}