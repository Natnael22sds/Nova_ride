import { useState, useEffect, useRef } from 'react';

const features = [
  {
    text: "Licensed professional drivers",
    icon: "👨‍✈️",
    color: "from-blue-500 to-blue-600",
    bgColor: "from-blue-50 to-blue-100/50"
  },
  {
    text: "24/7 airport transportation",
    icon: "🕐",
    color: "from-indigo-500 to-indigo-600",
    bgColor: "from-indigo-50 to-indigo-100/50"
  },
  {
    text: "Comfortable and clean vehicles",
    icon: "🧹",
    color: "from-green-500 to-green-600",
    bgColor: "from-green-50 to-green-100/50"
  },
  {
    text: "Transparent pricing",
    icon: "💰",
    color: "from-yellow-500 to-yellow-600",
    bgColor: "from-yellow-50 to-yellow-100/50"
  },
  {
    text: "Reliable booking system",
    icon: "📱",
    color: "from-purple-500 to-purple-600",
    bgColor: "from-purple-50 to-purple-100/50"
  },
  {
    text: "Safe and secure payments",
    icon: "🔒",
    color: "from-red-500 to-red-600",
    bgColor: "from-red-50 to-red-100/50"
  }
];

export default function Features() {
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
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50/30"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl animate-float-slower"></div>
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
            <span className="text-sm font-medium text-blue-700">Why Choose Us</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Why Choose NovaRide?
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to providing the best airport transportation experience
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.text}
              className={`
                relative group
                transition-all duration-700 delay-${index * 100}
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`
                relative bg-white rounded-2xl p-6
                border border-gray-100/50
                shadow-md hover:shadow-xl
                transition-all duration-500
                hover:-translate-y-1
                overflow-hidden
              `}>
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                {/* Feature Content */}
                <div className="relative flex items-start gap-4">
                  {/* Icon */}
                  <div className={`
                    flex-shrink-0 w-12 h-12 rounded-xl
                    bg-gradient-to-br ${feature.color}
                    flex items-center justify-center
                    text-2xl
                    shadow-lg shadow-${feature.color.split(' ')[1]}/30
                    group-hover:scale-110 transition-transform duration-500
                  `}>
                    <span className="relative z-10">{feature.icon}</span>
                    {/* Animated ring */}
                    <div className="absolute inset-0 rounded-xl border-2 border-white/20 animate-pulse-slow"></div>
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <p className="text-base font-semibold text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                      {feature.text}
                    </p>
                    
                    {/* Animated underline */}
                    <div className="w-0 h-0.5 mt-1 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-500"></div>
                  </div>

                  {/* Checkmark */}
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-100 scale-75">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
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

        {/* Stats Section */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="text-3xl font-bold text-blue-600">500+</div>
            <div className="text-sm text-gray-600 mt-1">Happy Riders</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="text-3xl font-bold text-purple-600">4.9★</div>
            <div className="text-sm text-gray-600 mt-1">Average Rating</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="text-3xl font-bold text-green-600">100%</div>
            <div className="text-sm text-gray-600 mt-1">On-Time Arrival</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="text-3xl font-bold text-orange-600">24/7</div>
            <div className="text-sm text-gray-600 mt-1">Support Available</div>
          </div>
        </div>

        {/* Bottom Trust Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md border border-gray-100">
            <span className="text-2xl">⭐</span>
            <span className="text-sm text-gray-700">
              <span className="font-semibold">Trusted by 500+</span> satisfied customers
            </span>
          </div>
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
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.5; }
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
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        .animate-shine {
          animation: shine 1.5s ease-in-out;
        }
      `}</style>
    </section>
  );
}