import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import sedanImg from "../../assets/Sedan.png";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Helper function to scroll with offset - added proper type
  const scrollToElement = (targetId: string, offset: number = 0) => {
    const element = document.getElementById(targetId);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset + offset;
      window.scrollTo({
        top: y,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 w-full px-3 sm:px-6 lg:px-8 py-3 sm:py-4 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-lg shadow-lg border-b border-gray-100/50"
            : "bg-white/80 backdrop-blur-sm shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
          >
            <div className="relative flex items-center gap-2">
              <img
                src={sedanImg}
                alt="NovaRide"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain group-hover:scale-105 transition-transform duration-300"
              />
              <span className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:via-indigo-600 group-hover:to-purple-600 transition-all duration-300">
                NovaRide
              </span>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300"></div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            <NavLink target="home" scrollToElement={scrollToElement}>
              Home
            </NavLink>
            <NavLink target="services" scrollToElement={scrollToElement}>
              Services
            </NavLink>
            <NavLink target="vehicles" scrollToElement={scrollToElement}>
              Vehicles
            </NavLink>
            <NavLink 
              target="contact" 
              scrollToElement={scrollToElement}
              offset={-100} // Scroll 100px further down for contact
            >
              Contact
            </NavLink>
            
            <Link
              to="/Booking"
              className="ml-4 relative group bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
                Book Now
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"></div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-4 sm:w-6 sm:h-5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-gray-800 rounded-full transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-1.5 sm:translate-y-2" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-gray-800 rounded-full transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-gray-800 rounded-full transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-1.5 sm:-translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="pt-3 pb-2 space-y-1 border-t border-gray-100 mt-3">
            <MobileNavLink
              target="home"
              scrollToElement={scrollToElement}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </MobileNavLink>
            <MobileNavLink
              target="services"
              scrollToElement={scrollToElement}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </MobileNavLink>
            <MobileNavLink
              target="vehicles"
              scrollToElement={scrollToElement}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Vehicles
            </MobileNavLink>
            <MobileNavLink
              target="contact"
              scrollToElement={scrollToElement}
              onClick={() => setIsMobileMenuOpen(false)}
              offset={200} // Scroll 200px further down for contact
            >
              Contact
            </MobileNavLink>
            <Link
              to="/Booking"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block mt-3 w-full text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 sm:py-3 rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300"
            >
              Book Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div className="h-[60px] sm:h-[72px]"></div>

      <style>{`
        @keyframes float-slight {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        
        .animate-float-slight {
          animation: float-slight 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}

// Desktop Navigation Link Component
function NavLink({
  target,
  children,
  scrollToElement,
  offset = 0,
}: {
  target: string;
  children: React.ReactNode;
  scrollToElement: (targetId: string, offset?: number) => void;
  offset?: number;
}) {
  const handleClick = () => {
    scrollToElement(target, offset);
  };

  return (
    <button
      onClick={handleClick}
      className="relative px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200 group"
    >
      {children}
      <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
    </button>
  );
}

// Mobile Navigation Link Component
function MobileNavLink({
  target,
  children,
  onClick,
  scrollToElement,
  offset = 0,
}: {
  target: string;
  children: React.ReactNode;
  onClick: () => void;
  scrollToElement: (targetId: string, offset?: number) => void;
  offset?: number;
}) {
  const handleClick = () => {
    onClick();
    setTimeout(() => {
      scrollToElement(target, offset);
    }, 150);
  };

  return (
    <button
      onClick={handleClick}
      className="block w-full text-left px-4 py-2.5 sm:py-3 text-sm sm:text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200"
    >
      {children}
    </button>
  );
}