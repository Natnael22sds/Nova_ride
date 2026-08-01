import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import sedanImg from "../../assets/Sedan.png"; // Import the sedan image

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block group">
              <div className="flex items-center gap-2">
                <img
                  src={sedanImg}
                  alt="NovaRide"
                  className="w-8 h-8 sm:w-9 sm:h-9 object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  NovaRide
                </span>
              </div>
              <div className="w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300 mt-1"></div>
            </Link>
            
            <p className="mt-4 text-sm text-gray-400 leading-relaxed max-w-xs">
              <span className="font-medium text-gray-300">
                Nova Ride Premium Taxi and Limo Service
              </span>{" "}
              provides reliable airport transfers, taxi, limousine, and long-distance transportation throughout Halifax and Nova Scotia. Book your ride with confidence 24/7.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              <SocialIcon href="#" label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="YouTube">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 relative inline-block">
              Quick Links
              <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400"></div>
            </h3>
            <ul className="space-y-3">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/HowItWorks">Services</FooterLink>
              <FooterLink to="/VehicleCards">Vehicles</FooterLink>
              <FooterLink to="/">About Us</FooterLink>
              <FooterLink to="/">Contact</FooterLink>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 relative inline-block">
              Services
              <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400"></div>
            </h3>
            <ul className="space-y-3">
              <li>
                <span className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-blue-400 group-hover:scale-150 transition-transform duration-200"></span>
                  Airport Transfers
                </span>
              </li>
              <li>
                <span className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-blue-400 group-hover:scale-150 transition-transform duration-200"></span>
                  City Tour
                </span>
              </li>
              <li>
                <span className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-blue-400 group-hover:scale-150 transition-transform duration-200"></span>
                  Corporate Rides
                </span>
              </li>
              <li>
                <span className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-blue-400 group-hover:scale-150 transition-transform duration-200"></span>
                  Group Bookings
                </span>
              </li>
              <li>
                <span className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-blue-400 group-hover:scale-150 transition-transform duration-200"></span>
                  Long Distance
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 relative inline-block">
              Contact
              <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400"></div>
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <span>Halifax, Nova Scotia, Canada</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <span>+1 (902) 880-2719</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <span>novaridecustomerservice@gmail.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>24/7 Support Available</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="sr-only">
          Nova Ride Premium Taxi and Limo Service provides airport transportation,
          taxi services, limousine services, corporate travel, and long-distance
          transportation throughout Halifax, Dartmouth, Bedford, and Nova Scotia,
          including Halifax Stanfield International Airport.
        </p>

        {/* Divider */}
        <div className="relative my-8 sm:my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-800"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="px-4 bg-gradient-to-br from-gray-900 via-gray-950 to-black">
              <span className="text-sm text-gray-600">✦</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {currentYear} Nova Ride Premium Taxi and Limo Service. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6 text-xs">
            <Link to="/privacy" className="text-gray-500 hover:text-gray-300 transition-colors duration-200">
              Privacy Policy
            </Link>
            <span className="w-px h-4 bg-gray-800"></span>
            <Link to="/terms" className="text-gray-500 hover:text-gray-300 transition-colors duration-200">
              Terms of Service
            </Link>
            <span className="w-px h-4 bg-gray-800"></span>
            <Link to="/cookies" className="text-gray-500 hover:text-gray-300 transition-colors duration-200">
              Cookies
            </Link>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span>All systems operational</span>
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
        
        @keyframes float-slight {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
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
        
        .animate-float-slight {
          animation: float-slight 2s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
}

// Social Icon Component
function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
    >
      {children}
    </a>
  );
}

// Footer Link Component
function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        to={to}
        className="text-gray-400 hover:text-white transition-all duration-200 flex items-center gap-2 group"
      >
        <span className="w-1 h-1 rounded-full bg-blue-400 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-200"></span>
        {children}
      </Link>
    </li>
  );
}