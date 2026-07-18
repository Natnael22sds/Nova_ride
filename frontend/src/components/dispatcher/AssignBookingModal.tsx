import { useState, useEffect, useRef } from "react";
import { assignBooking } from "../../api/assignment";
import { useNotification } from "../../context/NotificationContext";

interface Props {
  booking: any;
  drivers: any[];
  vehicles: any[];
  close: () => void;
  reload: () => void;
}

export default function AssignBookingModal({
  booking,
  drivers,
  vehicles,
  close,
  reload
}: Props) {
  const { showSuccess, showError } = useNotification();
  const [driverId, setDriverId] = useState("");
  const [vehicleId, setVehicleId] = useState("");
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [driverSearch, setDriverSearch] = useState("");
  const [vehicleSearch, setVehicleSearch] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        handleClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function submit() {
    if (!driverId) {
      showError("Please select a driver");
      return;
    }

    if (!vehicleId) {
      showError("Please select a vehicle");
      return;
    }

    try {
      setLoading(true);
      await assignBooking(booking.id, driverId, vehicleId);
      showSuccess("Driver assigned successfully 🚖");
      reload();
      handleClose();
    } catch (error: any) {
      console.error("Assignment failed:", error);
      showError(error.response?.data?.message || "Assignment failed");
    } finally {
      setLoading(false);
    }
  }

  function handleClose() {
    setDriverId("");
    setVehicleId("");
    setDriverSearch("");
    setVehicleSearch("");
    close();
  }

  // Filter drivers based on search
  const filteredDrivers = drivers.filter(driver => {
    const name = driver.user?.fullName || "Unknown Driver";
    return name.toLowerCase().includes(driverSearch.toLowerCase());
  });

  // Filter vehicles based on search
  const filteredVehicles = vehicles.filter(vehicle => {
    const searchTerm = `${vehicle.make} ${vehicle.model} ${vehicle.plateNumber}`.toLowerCase();
    return searchTerm.includes(vehicleSearch.toLowerCase());
  });

  // Get selected driver name
  const selectedDriver = drivers.find(d => d.id === driverId);
  const selectedDriverName = selectedDriver?.user?.fullName || "";

  // Get selected vehicle info
  const selectedVehicle = vehicles.find(v => v.id === vehicleId);
  const selectedVehicleInfo = selectedVehicle 
    ? `${selectedVehicle.make} ${selectedVehicle.model} (${selectedVehicle.plateNumber})`
    : "";

  return (
    <div
      className="
        fixed inset-0 
        bg-black/50 sm:bg-black/60 backdrop-blur-[2px] sm:backdrop-blur-sm
        flex items-center justify-center
        z-50
        px-3 sm:px-4
        transition-all duration-300
        overflow-y-auto
        py-4 sm:py-8
      "
      style={{
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' : 'none'
      }}
    >
      {/* Modal */}
      <div
        ref={modalRef}
        className={`
          bg-white rounded-2xl sm:rounded-3xl shadow-2xl 
          w-full 
          max-w-[95%] sm:max-w-md 
          mx-auto
          transform transition-all duration-300
          ${isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}
          max-h-[95vh] sm:max-h-[90vh]
          overflow-y-auto
        `}
      >
        {/* Header */}
        <div className="px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4 border-b border-gray-100 sticky top-0 bg-white z-10 rounded-t-2xl sm:rounded-t-3xl">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/30 flex-shrink-0">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="min-w-0">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 truncate">
                  Assign Trip
                </h2>
                <p className="text-[10px] sm:text-xs text-gray-500 truncate">Assign driver and vehicle to booking</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center flex-shrink-0"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 hover:text-gray-600 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 sm:px-6 py-4 sm:py-5">
          <div className="space-y-4 sm:space-y-5">
            {/* Booking Info Card */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50/50 rounded-xl p-3 sm:p-4 border border-purple-100/50">
              <div className="flex items-center gap-2 mb-1">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-xs sm:text-sm font-medium text-gray-700">Booking Reference</span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-gray-900 font-mono">
                {booking?.bookingReference || "N/A"}
              </p>
            </div>

            {/* Preferred Vehicle Display */}
            <div className="bg-gray-50 rounded-xl p-3 sm:p-4 border border-gray-100">
              <div className="flex items-center gap-2 mb-1">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span className="text-xs sm:text-sm font-medium text-gray-600">Preferred Vehicle</span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-gray-900">
                {booking?.preferredVehicleType || "Not specified"}
              </p>
            </div>

            {/* Driver Selection */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                Select Driver <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-2.5 sm:pl-3 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <select
                  className={`
                    w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2.5 sm:py-3 
                    text-sm sm:text-base
                    rounded-lg sm:rounded-xl border-2
                    focus:outline-none focus:ring-2 focus:ring-purple-500/20
                    transition-all duration-200
                    ${driverId 
                      ? "border-purple-500 bg-purple-50/50" 
                      : "border-gray-200 hover:border-gray-300"
                    }
                    appearance-none
                    bg-white
                  `}
                  value={driverId}
                  onChange={(e) => setDriverId(e.target.value)}
                >
                  <option value="">Select Driver</option>
                  {filteredDrivers.map((driver) => (
                    <option key={driver.id} value={driver.id}>
                      {driver.user?.fullName || "Unknown Driver"}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-2.5 sm:pr-3 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {driverId && (
                <div className="mt-1.5 flex items-center gap-1.5 text-xs text-green-600">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Selected: {selectedDriverName}</span>
                </div>
              )}
            </div>

            {/* Vehicle Selection */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                Select Vehicle <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-2.5 sm:pl-3 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <select
                  className={`
                    w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2.5 sm:py-3 
                    text-sm sm:text-base
                    rounded-lg sm:rounded-xl border-2
                    focus:outline-none focus:ring-2 focus:ring-purple-500/20
                    transition-all duration-200
                    ${vehicleId 
                      ? "border-purple-500 bg-purple-50/50" 
                      : "border-gray-200 hover:border-gray-300"
                    }
                    appearance-none
                    bg-white
                  `}
                  value={vehicleId}
                  onChange={(e) => setVehicleId(e.target.value)}
                >
                  <option value="">Select Vehicle</option>
                  {filteredVehicles.map((vehicle) => (
                    <option key={vehicle.id} value={vehicle.id}>
                      {vehicle.make} {vehicle.model} - {vehicle.plateNumber}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-2.5 sm:pr-3 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {vehicleId && (
                <div className="mt-1.5 flex items-center gap-1.5 text-xs text-green-600">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Selected: {selectedVehicleInfo}</span>
                </div>
              )}
            </div>

            {/* Assignment Summary */}
            {driverId && vehicleId && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50/50 rounded-xl p-3 sm:p-4 border border-green-100/50 animate-fade-in">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs sm:text-sm font-medium text-green-700">Ready to Assign</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                  <div>
                    <span className="text-gray-500">Driver:</span>
                    <span className="ml-1 font-medium text-gray-900">{selectedDriverName}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Vehicle:</span>
                    <span className="ml-1 font-medium text-gray-900">{selectedVehicleInfo}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-3 sm:pt-4 border-t border-gray-100 sticky bottom-0 bg-white rounded-b-2xl sm:rounded-b-3xl">
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
            <button
              onClick={handleClose}
              disabled={loading}
              className="
                w-full sm:flex-1 px-4 py-2.5 sm:py-3 
                rounded-lg sm:rounded-xl 
                border-2 border-gray-200 
                text-gray-700 font-medium text-sm sm:text-base
                hover:bg-gray-50 hover:border-gray-300
                transition-all duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              Cancel
            </button>

            <button
              onClick={submit}
              disabled={!driverId || !vehicleId || loading}
              className={`
                w-full sm:flex-1 relative group px-4 py-2.5 sm:py-3 
                rounded-lg sm:rounded-xl 
                font-semibold text-sm sm:text-base text-white
                transition-all duration-200
                overflow-hidden
                ${(!driverId || !vehicleId || loading)
                  ? "bg-gray-300 cursor-not-allowed" 
                  : "bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-xl hover:shadow-purple-500/25 active:scale-95"
                }
              `}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 sm:h-5 sm:w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="hidden xs:inline">Assigning...</span>
                    <span className="xs:hidden">Assigning</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="hidden xs:inline">Assign Trip</span>
                    <span className="xs:hidden">Assign</span>
                  </>
                )}
              </span>
              {!loading && driverId && vehicleId && (
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"></div>
              )}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}