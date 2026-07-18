import { useState } from 'react';

const vehicles = [
  {
    name: "Sedan",
    capacity: "4 passengers",
    description: "Comfortable rides for individuals and small groups",
    icon: "🚗",
    features: ["Air Conditioning", "USB Charging", "Premium Sound"],
    color: "from-blue-400 to-blue-600",
    bgGradient: "from-blue-50 to-blue-100/50"
  },
  {
    name: "SUV",
    capacity: "6 passengers",
    description: "Extra space for families and luggage",
    icon: "🚙",
    features: ["Extra Legroom", "Large Trunk", "All-Wheel Drive"],
    color: "from-orange-400 to-orange-600",
    bgGradient: "from-orange-50 to-orange-100/50"
  },
  {
    name: "Van",
    capacity: "8 passengers",
    description: "Perfect for larger groups",
    icon: "🚐",
    features: ["Spacious Interior", "Sliding Doors", "Group Friendly"],
    color: "from-purple-400 to-purple-600",
    bgGradient: "from-purple-50 to-purple-100/50"
  }
];

export default function VehicleCards() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-400/5 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 rounded-full px-4 py-1.5 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-blue-700">Available Vehicles</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Choose Your Perfect Ride
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Select from our fleet of modern, comfortable vehicles for your journey
          </p>
        </div>

        {/* Vehicle Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {vehicles.map((vehicle, index) => (
            <div
              key={vehicle.name}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`
                group relative bg-white rounded-3xl shadow-lg overflow-hidden 
                transition-all duration-500 hover:shadow-2xl hover:shadow-${vehicle.color.split(' ')[1]}/20
                transform hover:-translate-y-2
                border border-gray-100/50
              `}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${vehicle.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

              {/* Icon/Vehicle Representation */}
              <div className="relative p-6 sm:p-8">
                <div className={`
                  relative w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-2xl 
                  bg-gradient-to-br ${vehicle.color} 
                  flex items-center justify-center
                  shadow-lg shadow-${vehicle.color.split(' ')[1]}/30
                  group-hover:scale-110 transition-transform duration-500
                `}>
                  <span className="text-5xl sm:text-6xl relative z-10">
                    {vehicle.icon}
                  </span>
                  {/* Animated ring */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-white/20 animate-pulse-slow"></div>
                </div>

                {/* Vehicle Name */}
                <h3 className="mt-5 text-2xl sm:text-3xl font-bold text-center text-gray-900">
                  {vehicle.name}
                  <span className={`
                    block text-sm font-normal text-gray-500 mt-1
                    group-hover:text-${vehicle.color.split(' ')[1]} transition-colors duration-300
                  `}>
                    {vehicle.capacity}
                  </span>
                </h3>
              </div>

              {/* Description */}
              <div className="relative px-6 pb-4">
                <p className="text-gray-600 text-center text-sm sm:text-base leading-relaxed">
                  {vehicle.description}
                </p>
              </div>

              {/* Features */}
              <div className="relative px-6 pb-6">
                <div className="flex flex-wrap gap-2 justify-center">
                  {vehicle.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-full border border-gray-200/50 group-hover:bg-white transition-colors duration-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Select Button */}
              <div className="relative px-6 pb-6">
                <button className={`
                  w-full py-3 rounded-xl font-semibold text-sm
                  transition-all duration-300 transform
                  bg-gradient-to-r ${vehicle.color}
                  text-white shadow-lg shadow-${vehicle.color.split(' ')[1]}/30
                  hover:shadow-xl hover:shadow-${vehicle.color.split(' ')[1]}/40
                  hover:scale-[1.02] active:scale-95
                  relative overflow-hidden group/btn
                `}>
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Select {vehicle.name}
                    <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>

              {/* Hover Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
                <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform skew-x-12 group-hover:animate-shine"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            🚀 All vehicles are sanitized and maintained to the highest standards
          </p>
        </div>
      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(30px, -30px); }
        }
        
        @keyframes float-slower {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(-40px, 40px); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1) translate(-50%, -50%); opacity: 0.3; }
          50% { transform: scale(1.2) translate(-50%, -50%); opacity: 0.5; }
        }
        
        @keyframes shine {
          0% { left: -100%; }
          100% { left: 200%; }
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
        
        .animate-shine {
          animation: shine 1.5s ease-in-out;
        }
      `}</style>
    </section>
  );
}