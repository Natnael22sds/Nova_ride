import { useState, useEffect, useRef } from "react";
import { createVehicle } from "../../api/vehicle";
import { useNotification } from "../../context/NotificationContext";

interface Props {
  close: () => void;
  reload: () => void;
}

export default function AddVehicleModal({
  close,
  reload
}: Props) {
  const { showSuccess, showError } = useNotification();
  const [form, setForm] = useState({
    make: "",
    model: "",
    year: "",
    color: "",
    plateNumber: "",
    vehicleType: "SUV",
    passengerCapacity: "",
    luggageCapacity: ""
  });
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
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
        close();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [close]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        close();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [close]);

  function change(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function submit() {
    try {
      setLoading(true);
      await createVehicle({
        ...form,
        year: Number(form.year),
        passengerCapacity: Number(form.passengerCapacity),
        luggageCapacity: Number(form.luggageCapacity)
      });
      showSuccess("Vehicle created successfully 🚗");
      reload();
      close();
    } catch (error: any) {
      console.error(error);
      showError(error.response?.data?.message || "Vehicle creation failed");
    } finally {
      setLoading(false);
    }
  }

  const vehicleTypes = [
    { value: "SUV", label: "SUV", icon: "🚙" },
    { value: "SEDAN", label: "Sedan", icon: "🚗" },
    { value: "VAN", label: "Van", icon: "🚐" },
    { value: "HIGHLANDER", label: "Highlander", icon: "🚘" }
  ];

  return (
    <div
      className="
        fixed inset-0 
        bg-black/50 backdrop-blur-sm
        flex items-center justify-center
        z-50
        px-4
        transition-all duration-300
        overflow-y-auto
        py-4 sm:py-8
      "
      style={{
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' : 'none'
      }}
    >
      <div
        ref={modalRef}
        className={`
          bg-white rounded-2xl shadow-2xl 
          w-full max-w-md 
          transform transition-all duration-300
          ${isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}
          max-h-[95vh] overflow-y-auto
        `}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/30">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Add Vehicle</h2>
                <p className="text-xs text-gray-500">Add a new vehicle to your fleet</p>
              </div>
            </div>
            <button
              onClick={close}
              className="w-8 h-8 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-gray-400 hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="px-6 py-5">
          <div className="space-y-4">
            <input
              name="make"
              placeholder="Make"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 placeholder-gray-400"
              onChange={change}
            />

            <input
              name="model"
              placeholder="Model"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 placeholder-gray-400"
              onChange={change}
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                name="year"
                placeholder="Year"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 placeholder-gray-400"
                onChange={change}
              />
              <input
                name="color"
                placeholder="Color"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 placeholder-gray-400"
                onChange={change}
              />
            </div>

            <input
              name="plateNumber"
              placeholder="Plate Number"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 placeholder-gray-400"
              onChange={change}
            />

            <div className="relative">
              <select
                name="vehicleType"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 appearance-none bg-white"
                value={form.vehicleType}
                onChange={change}
              >
                {vehicleTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.icon} {type.label}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                name="passengerCapacity"
                placeholder="Passenger Capacity"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 placeholder-gray-400"
                onChange={change}
              />
              <input
                name="luggageCapacity"
                placeholder="Luggage Capacity"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 placeholder-gray-400"
                onChange={change}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 pt-4 border-t border-gray-100 sticky bottom-0 bg-white rounded-b-2xl">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={close}
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 order-2 sm:order-1"
            >
              Cancel
            </button>
            <button
              onClick={submit}
              disabled={loading}
              className={`
                flex-1 relative px-4 py-3 rounded-xl font-semibold text-white
                transition-all duration-200 overflow-hidden
                order-1 sm:order-2
                ${loading 
                  ? "bg-gray-400 cursor-not-allowed" 
                  : "bg-gradient-to-r from-green-600 to-emerald-600 hover:shadow-xl hover:shadow-green-500/25 hover:scale-[1.02] active:scale-95"
                }
              `}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Create Vehicle
                  </>
                )}
              </span>
              {!loading && (
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-emerald-500 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"></div>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}