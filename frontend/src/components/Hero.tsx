import { useEffect, useRef, useState } from 'react';
import { Link } from "react-router-dom";
import sedanImg from "../../assets/Sedan.png"; // Import the sedan image

export default function Hero() {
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
      className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-blue-50/30"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl animate-float-slower" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-400/5 rounded-full blur-3xl animate-pulse-slow" />
        
        {/* Floating Car Image - Top Right */}
        <div className="absolute top-2 right-2 xs:top-4 xs:right-4 sm:top-10 sm:right-10 md:top-20 md:right-20 lg:top-20 lg:right-40 w-16 xs:w-20 sm:w-32 md:w-40 lg:w-48 xl:w-64 opacity-30 sm:opacity-40 animate-float-slow pointer-events-none">
          <img src={sedanImg} alt="Car" className="w-full h-auto object-contain" />
        </div>
        
        {/* Floating Car Image - Bottom Left */}
        <div className="absolute bottom-2 left-2 xs:bottom-4 xs:left-4 sm:bottom-10 sm:left-10 md:bottom-20 md:left-20 lg:bottom-20 lg:left-40 w-12 xs:w-16 sm:w-24 md:w-32 lg:w-36 xl:w-48 opacity-20 sm:opacity-30 animate-float-slower pointer-events-none">
          <img src={sedanImg} alt="Car" className="w-full h-auto object-contain transform -scale-x-100" />
        </div>
      </div>

      <div className="relative z-10 text-center max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Small badge */}
        <div
          className={`inline-flex items-center gap-2 bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 rounded-full px-4 py-1.5 mb-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-sm font-medium text-blue-700">Available 24/7</span>
        </div>

        {/* Main Heading */}
        <h1
          className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Reliable Airport Taxi
          </span>
          <br />
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              & Limo Service in Halifax
            </span>
          </span>
        </h1>

        {/* Cars below heading - Visible on mobile */}
        <div className="flex justify-center items-center gap-6 sm:hidden mt-2">
          <div className="w-12 opacity-30 animate-float-slow pointer-events-none">
            <img src={sedanImg} alt="Car" className="w-full h-auto object-contain" />
          </div>
          <div className="w-12 opacity-30 animate-float-slower pointer-events-none">
            <img src={sedanImg} alt="Car" className="w-full h-auto object-contain transform -scale-x-100" />
          </div>
        </div>

        {/* Description */}
        <p
          className={`mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Comfortable, reliable airport transfers, city rides, and
          <span className="font-medium text-gray-800">
            {" "}private tour services
          </span>
          {" "}throughout
          <span className="font-medium text-gray-800">
            {" "}Nova Scotia
          </span>
          , including
          <span className="font-medium text-gray-800">
            {" "}Halifax Stanfield International Airport
          </span>
          {" "}pickups and drop-offs.
        </p>

        {/* Limo Service Badge */}
        <div
          className={`mt-4 flex justify-center transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-amber-50 to-yellow-50/80 backdrop-blur-sm border border-amber-200/60 rounded-full px-3 sm:px-5 py-1.5 sm:py-2 shadow-sm">
            <span className="text-base sm:text-lg">🚗</span>
            <span className="text-xs sm:text-sm font-medium text-amber-700">
              Premium Limo Service Available
            </span>
            <span className="text-[8px] sm:text-[10px] font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
              VIP
            </span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div
          className={`mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <Link
            to="/Booking"
            className="group relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-2xl text-base sm:text-lg font-semibold shadow-xl shadow-blue-600/20 hover:shadow-2xl hover:shadow-blue-600/30 transition-all duration-300 hover:scale-105 active:scale-95 w-full sm:w-auto"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
              Book Your Ride
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"></div>
          </Link>

          <Link
            to="/About"
            className="group bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-700 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-2xl text-base sm:text-lg font-semibold hover:bg-white hover:border-gray-300 hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 w-full sm:w-auto"
          >
            <span className="flex items-center justify-center gap-2 sm:gap-3">
              Learn More
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </Link>
        </div>

        {/* Trust Indicators */}
        <div
          className={`mt-8 sm:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>100% Licensed</span>
          </div>
          <div className="w-px h-4 sm:h-5 bg-gray-200 hidden xs:block"></div>
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>24/7 Service</span>
          </div>
          <div className="w-px h-4 sm:h-5 bg-gray-200 hidden xs:block"></div>
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span>5 ★ (2,000+ rides)</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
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
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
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
      `}</style>
    </section>
  );
}