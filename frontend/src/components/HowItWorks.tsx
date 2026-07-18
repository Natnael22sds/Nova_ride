import { useState, useEffect, useRef } from 'react';

const steps = [
  {
    number: "01",
    title: "Book Your Ride",
    description: "Enter your pickup, destination, travel date, and passenger details.",
    icon: "📝",
    color: "from-blue-500 to-blue-600",
    bgColor: "from-blue-50 to-blue-100/50"
  },
  {
    number: "02",
    title: "Driver Assignment",
    description: "Our dispatcher assigns the best available driver and vehicle.",
    icon: "👤",
    color: "from-purple-500 to-purple-600",
    bgColor: "from-purple-50 to-purple-100/50"
  },
  {
    number: "03",
    title: "Enjoy Your Trip",
    description: "Your professional driver arrives and takes you safely to your destination.",
    icon: "🎉",
    color: "from-green-500 to-green-600",
    bgColor: "from-green-50 to-green-100/50"
  }
];

export default function HowItWorks() {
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
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-blue-50/30"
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
            <span className="text-sm font-medium text-blue-700">Simple Process</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            How NovaRide Works
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Three simple steps to your comfortable ride
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden md:block absolute top-1/3 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 -translate-y-1/2"></div>
          
          {steps.map((step, index) => (
            <div
              key={step.number}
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
                group-hover:shadow-${step.color.split(' ')[1]}/20
                overflow-hidden
              `}>
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                {/* Step Number with Icon */}
                <div className="relative">
                  <div className={`
                    relative w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-2xl
                    bg-gradient-to-br ${step.color}
                    flex items-center justify-center
                    shadow-lg shadow-${step.color.split(' ')[1]}/30
                    group-hover:scale-110 transition-transform duration-500
                  `}>
                    <span className="text-3xl sm:text-4xl relative z-10">
                      {step.icon}
                    </span>
                    {/* Animated ring */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-white/20 animate-pulse-slow"></div>
                    
                    {/* Step Number Badge */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-xs font-bold text-gray-700">
                      {step.number}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative mt-6 text-center">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                    {step.title}
                  </h3>
                  
                  <div className="w-12 h-1 mx-auto mt-3 rounded-full bg-gradient-to-r from-gray-300 to-gray-400 group-hover:from-blue-400 group-hover:to-blue-500 transition-all duration-300"></div>
                  
                  <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Step Counter */}
                  <div className="mt-4 flex items-center justify-center gap-1">
                    {steps.map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === index
                            ? `w-6 bg-gradient-to-r ${step.color}`
                            : 'w-1.5 bg-gray-300'
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Hover Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
                  <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform skew-x-12 group-hover:animate-shine"></div>
                </div>
              </div>

              {/* Connector Arrow - Mobile/Tablet */}
              {index < steps.length - 1 && (
                <div className="md:hidden flex justify-center my-2">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 text-center">
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md border border-gray-100">
            <span className="text-sm text-gray-600">
              ⏱️ <span className="font-semibold">Fast & Easy</span> — Book in under 2 minutes
            </span>
            <div className="w-px h-6 bg-gray-200"></div>
            <span className="text-sm text-gray-600">
              ✅ <span className="font-semibold">100%</span> Satisfaction Guaranteed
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