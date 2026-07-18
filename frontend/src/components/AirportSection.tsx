import { useState, useEffect, useRef } from 'react';

const services = [
  {
    title: "Flight Pickup",
    description: "We monitor your arrival and provide reliable airport pickup.",
    icon: "✈️",
    color: "from-blue-500 to-blue-600",
    bgColor: "from-blue-50 to-blue-100/50",
    features: ["Real-time flight tracking", "Waiting time included", "Meet & greet service"]
  },
  {
    title: "Professional Drivers",
    description: "Experienced drivers ready for safe and comfortable trips.",
    icon: "👨‍✈️",
    color: "from-purple-500 to-purple-600",
    bgColor: "from-purple-50 to-purple-100/50",
    features: ["Licensed professionals", "Local knowledge", "Safe driving record"]
  },
  {
    title: "24/7 Service",
    description: "Book your ride anytime, day or night.",
    icon: "🌙",
    color: "from-green-500 to-green-600",
    bgColor: "from-green-50 to-green-100/50",
    features: ["Always available", "Late night support", "Instant booking"]
  }
];

export default function AirportSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/30"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple-400/5 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-400/5 rounded-full blur-3xl animate-pulse-slow"></div>
        
        {/* Animated Airplane */}
        <div className="absolute top-10 left-10 text-6xl opacity-10 animate-float-slow">
          ✈️
        </div>
        <div className="absolute bottom-10 right-10 text-4xl opacity-10 animate-float-slower">
          🛩️
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 rounded-full px-4 py-1.5 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-blue-700">Airport Transfers</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Airport Transfers Made Simple
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Experience stress-free airport transportation with our premium service
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`
                relative group
                transition-all duration-700 delay-${index * 150}
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className={`
                relative bg-white rounded-3xl shadow-lg p-6 sm:p-8
                border border-gray-100/50
                transition-all duration-500
                hover:shadow-2xl hover:-translate-y-2
                group-hover:shadow-${service.color.split(' ')[1]}/20
                overflow-hidden
                h-full
              `}>
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                {/* Icon */}
                <div className="relative">
                  <div className={`
                    relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl
                    bg-gradient-to-br ${service.color}
                    flex items-center justify-center
                    shadow-lg shadow-${service.color.split(' ')[1]}/30
                    group-hover:scale-110 transition-transform duration-500
                    mx-auto
                  `}>
                    <span className="text-3xl sm:text-4xl relative z-10">
                      {service.icon}
                    </span>
                    {/* Animated ring */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-white/20 animate-pulse-slow"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative mt-6 text-center">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <div className="w-12 h-1 mx-auto mt-3 rounded-full bg-gradient-to-r from-gray-300 to-gray-400 group-hover:from-blue-400 group-hover:to-blue-500 transition-all duration-300"></div>
                  
                  <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    {service.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-full border border-gray-200/50 group-hover:bg-white transition-colors duration-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
                  <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform skew-x-12 group-hover:animate-shine"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="text-3xl mb-2">🛡️</div>
            <div className="text-sm font-semibold text-gray-800">Safe & Secure</div>
            <div className="text-xs text-gray-500">Vetted drivers</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="text-3xl mb-2">⏰</div>
            <div className="text-sm font-semibold text-gray-800">On-Time Guarantee</div>
            <div className="text-xs text-gray-500">Never miss a flight</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="text-3xl mb-2">💳</div>
            <div className="text-sm font-semibold text-gray-800">Flexible Payment</div>
            <div className="text-xs text-gray-500">Multiple options</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="text-3xl mb-2">📱</div>
            <div className="text-sm font-semibold text-gray-800">Easy Booking</div>
            <div className="text-xs text-gray-500">Quick & convenient</div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md border border-gray-100">
            <span className="text-sm text-gray-700">
              ✈️ <span className="font-semibold">Free flight monitoring</span> — We track your flight
            </span>
            <div className="w-px h-6 bg-gray-200"></div>
            <span className="text-sm text-gray-700">
              🎯 <span className="font-semibold">90%</span> of bookings are confirmed in under 5 minutes
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(-30px, -30px); }
        }
        
        @keyframes float-slower {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(30px, 30px); }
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