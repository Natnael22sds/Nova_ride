import {
  useForm
} from "react-hook-form";
import CustomBookingCard from "../components/CustomBookingCard";
import {
  z
} from "zod";
import {
  zodResolver
} from "@hookform/resolvers/zod";
import api from "../api/axios";
import {
  useEffect,
  useState
} from "react";
import {
  getRouteFares
} from "../api/routeFare";
import type {
  RouteFare
} from "../types/routeFare";
import {
  useNavigate
} from "react-router-dom";

const bookingSchema = z.object({
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(5),
  pickupDateTime: z.string(),
  passengers: z.coerce.number().min(1),
  luggage: z.coerce.number().optional(),
  flightNumber: z.string().optional(),
  notes: z.string().optional(),
  preferredVehicleType: z.enum([
    "SEDAN",
    "SUV",
    "HIGHLANDER",
    "VAN"
  ]),
  paymentOption: z.enum([
    "PAY_IN_CAR",
    "CARD",
    "PAYPAL"
  ])
});

type BookingForm = z.input<typeof bookingSchema>;
type BookingData = z.output<typeof bookingSchema>;

export default function Booking() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,

  } = useForm<BookingForm, any, BookingData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      paymentOption: "PAY_IN_CAR",
      preferredVehicleType: "SEDAN"
    }
  });

  const [routes, setRoutes] = useState<RouteFare[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<RouteFare | null>(null);
  const [pickupAddress, setPickupAddress] = useState<string>("");
  const [destinationAddress, setDestinationAddress] = useState<string>("");
  const [showCustomRoute, setShowCustomRoute] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false); // ← ADD THIS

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
  const pickupOptions = [...new Set(routes.map(r => r.pickupAddress))];
  
  // Get destinations based on selected pickup
  const destinationOptions = routes
    .filter(r => r.pickupAddress === pickupAddress)
    .map(r => r.destinationAddress);

  // Handle pickup change
  const handlePickupChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    
    if (value === "custom-route") {
      setShowCustomRoute(true);
      setPickupAddress("");
      setDestinationAddress("");
      setSelectedRoute(null);
      return;
    }
    
    setShowCustomRoute(false);
    setPickupAddress(value);
    setDestinationAddress("");
    setSelectedRoute(null);
  };

  // Handle destination change
  const handleDestinationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setDestinationAddress(value);
    
    // Find matching route
    const route = routes.find(
      r => r.pickupAddress === pickupAddress && r.destinationAddress === value
    );
    setSelectedRoute(route || null);
  };

  const submit = async (data: BookingData) => {
    if (!selectedRoute) {
      alert("Please select a route");
      return;
    }

    setIsLoading(true); // ← START LOADING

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
      setIsLoading(false); // ← STOP LOADING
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
            {/* Pickup Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Pickup Location <span className="text-red-500">*</span>
              </label>
              <select
                value={pickupAddress}
                onChange={handlePickupChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-white"
              >
                <option value="">Select pickup location</option>
                {pickupOptions.map((address) => (
                  <option key={address} value={address}>
                    📍 {address}
                  </option>
                ))}
                <option value="custom-route" className="text-blue-600 font-medium border-t-2 border-gray-200 bg-blue-50">
                  ✉️ Request Custom Route
                </option>
              </select>
            </div>

            {/* Destination Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Destination <span className="text-red-500">*</span>
              </label>
              <select
                value={destinationAddress}
                onChange={handleDestinationChange}
                disabled={!pickupAddress || showCustomRoute}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">Select destination</option>
                {destinationOptions.map((address) => (
                  <option key={address} value={address}>
                    📍 {address}
                  </option>
                ))}
              </select>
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

          {/* Custom Route Card - Shows when custom route is selected from dropdown */}
          {showCustomRoute && (
            <div className="mt-4 animate-fade-in">
              <CustomBookingCard />
            </div>
          )}
        </div>

        {/* Form - only show if NOT custom route */}
        {!showCustomRoute && (
          <form onSubmit={handleSubmit(submit)} className="space-y-6">
            {/* Choose Vehicle Type */}
     <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-100">
  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
    <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
    Choose Vehicle Type
  </h3>
  
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
    {[
      { value: "SEDAN", label: "Sedan", icon: "🚗", desc: "4 passengers", price: "Standard" },
      { value: "SUV", label: "SUV", icon: "🚙", desc: "6 passengers", price: "Premium" },
      { value: "HIGHLANDER", label: "Highlander", icon: "🚘", desc: "7 passengers", price: "Premium+" },
      { value: "VAN", label: "Van", icon: "🚐", desc: "8 passengers", price: "Family" }
    ].map((vehicle) => (
      <label
        key={vehicle.value}
        className={`
          relative group cursor-pointer
          transition-all duration-300
          rounded-xl p-4
          flex flex-col items-center gap-1
          border-2
          bg-white
          [&:has(input:checked)]:border-blue-500 
          [&:has(input:checked)]:bg-gradient-to-br 
          [&:has(input:checked)]:from-blue-50 
          [&:has(input:checked)]:to-indigo-50/50 
          [&:has(input:checked)]:shadow-lg 
          [&:has(input:checked)]:shadow-blue-500/10 
          [&:has(input:checked)]:ring-2 
          [&:has(input:checked)]:ring-blue-500/20 
          [&:has(input:checked)]:scale-[1.02]
          border-gray-200 hover:border-blue-300 hover:shadow-md hover:scale-[1.02]
        `}
      >
        <input
          type="radio"
          value={vehicle.value}
          {...register("preferredVehicleType")}
          className="absolute opacity-0 w-0 h-0"
        />
        
        {/* Icon with glow effect */}
        <div className={`
          text-3xl sm:text-4xl transition-transform duration-300
          group-hover:scale-110
          [&:has(input:checked)]:scale-110
        `}>
          {vehicle.icon}
        </div>
        
        {/* Vehicle Name */}
        <span className={`
          text-sm sm:text-base font-bold transition-colors duration-200
          group-[&:has(input:checked)]:text-blue-700
          text-gray-800
        `}>
          {vehicle.label}
        </span>
        
        {/* Description */}
        <span className="text-xs text-gray-500">{vehicle.desc}</span>
        
        {/* Price Badge */}
        <span className={`
          text-[10px] font-medium px-2.5 py-0.5 rounded-full mt-1 transition-all duration-200
          group-[&:has(input:checked)]:bg-blue-100 group-[&:has(input:checked)]:text-blue-700
          bg-gray-100 text-gray-500 group-hover:bg-blue-50 group-hover:text-blue-600
        `}>
          {vehicle.price}
        </span>
        
        {/* Custom Radio Button - Top Right */}
        <div className={`
          absolute top-2 right-2 w-5 h-5 rounded-full border-2 flex items-center justify-center
          transition-all duration-300
          group-[&:has(input:checked)]:border-blue-500 group-[&:has(input:checked)]:bg-blue-500 group-[&:has(input:checked)]:shadow-md group-[&:has(input:checked)]:shadow-blue-500/30
          border-gray-300 group-hover:border-blue-400
        `}>
          <svg className={`
            w-3 h-3 text-white transition-all duration-300
            group-[&:has(input:checked)]:opacity-100 group-[&:has(input:checked)]:scale-100
            opacity-0 scale-50
          `} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        {/* Selected Badge - Bottom Right */}
        <div className={`
          absolute -bottom-1.5 -right-1.5 w-6 h-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30
          transition-all duration-300
          opacity-0 scale-0
          group-[&:has(input:checked)]:opacity-100 group-[&:has(input:checked)]:scale-100
        `}>
          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        {/* Shine Effect on Hover */}
        <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
          <div className={`
            absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
            transform -translate-x-full 
            group-hover:translate-x-full group-hover:opacity-100
            transition-all duration-700
            opacity-0
          `}></div>
        </div>
      </label>
    ))}
  </div>
</div>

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
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                    placeholder="Number of passengers"
                    {...register("passengers")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Luggage quantity
                  </label>
                  <input
                    type="number"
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
              </div>
            </div>

            {/* Payment Method */}
            <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-100">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
                Payment Method
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label
                  className={`
                    relative group border-2 rounded-xl p-4 cursor-pointer
                    transition-all duration-300 hover:shadow-lg hover:scale-[1.02]
                    flex items-center gap-3
                    border-gray-200 hover:border-gray-300 bg-white
                  `}
                >
                  <input
                    type="radio"
                    value="PAY_IN_CAR"
                    {...register("paymentOption")}
                    className="absolute opacity-0"
                  />
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-gray-400 flex items-center justify-center flex-shrink-0 transition-all duration-300"></div>
                  <div>
                    <div className="text-xl">💵</div>
                    <div className="text-sm font-medium text-gray-700">Pay in Car</div>
                    <div className="text-xs text-gray-400">Cash or card on arrival</div>
                  </div>
                </label>

                <label
                  className={`
                    relative group border-2 rounded-xl p-4 cursor-pointer
                    transition-all duration-300 hover:shadow-lg hover:scale-[1.02]
                    flex items-center gap-3
                    border-gray-200 hover:border-gray-300 bg-white
                  `}
                >
                  <input
                    type="radio"
                    value="CARD"
                    {...register("paymentOption")}
                    className="absolute opacity-0"
                  />
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-gray-400 flex items-center justify-center flex-shrink-0 transition-all duration-300"></div>
                  <div>
                    <div className="text-xl">💳</div>
                    <div className="text-sm font-medium text-gray-700">Card Payment</div>
                    <div className="text-xs text-gray-400">Card, Apple Pay, Google Pay</div>
                  </div>
                </label>

                <label
                  className={`
                    relative group border-2 rounded-xl p-4 cursor-pointer
                    transition-all duration-300 hover:shadow-lg hover:scale-[1.02]
                    flex items-center gap-3
                    border-gray-200 hover:border-gray-300 bg-white
                  `}
                >
                  <input
                    type="radio"
                    value="PAYPAL"
                    {...register("paymentOption")}
                    className="absolute opacity-0"
                  />
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-gray-400 flex items-center justify-center flex-shrink-0 transition-all duration-300"></div>
                  <div>
                    <div className="text-xl">🅿️</div>
                    <div className="text-sm font-medium text-gray-700">PayPal</div>
                    <div className="text-xs text-gray-400">Secure online payment</div>
                  </div>
                </label>
              </div>
            </div>

            <style>{`
              input[type="radio"]:checked + div {
                border-color: #3b82f6;
                background-color: #3b82f6;
              }
              
              input[type="radio"]:checked + div::after {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 8px;
                height: 8px;
                background-color: white;
                border-radius: 50%;
              }
              
              @keyframes fade-in {
                from {
                  opacity: 0;
                  transform: translateY(-10px);
                }
                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }
              
              .animate-fade-in {
                animation: fade-in 0.3s ease-out;
              }
            `}</style>

            {/* Submit Button - Updated with loading state */}
            <button
              type="submit"
              disabled={!selectedRoute || isLoading}
              className={`
                w-full px-8 py-4 rounded-xl text-white font-semibold text-lg
                transition-all duration-300
                ${selectedRoute && !isLoading
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-xl hover:shadow-blue-500/25 hover:scale-[1.02] active:scale-95" 
                  : "bg-gray-300 cursor-not-allowed"
                }
              `}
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
    </div>
  );
}