import { useMemo, useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp, Search, MapPin } from "lucide-react";
import { flatRates } from "../data/flatRates";

// Type definitions
interface Route {
  from: string;
  to: string;
  fare: number;
}

export default function FlatRatesDropdown() {
  const [open, setOpen] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus search input only when explicitly clicked, not on dropdown open
  const handleSearchFocus = () => {
    // This will be called when user clicks the search input
  };

  const filteredRates = useMemo<Route[]>(() => {
    const value = search.toLowerCase().trim();
    if (!value) return flatRates;
    return flatRates.filter(
      (route: Route) =>
        route.from.toLowerCase().includes(value) ||
        route.to.toLowerCase().includes(value)
    );
  }, [search]);

  // Get unique locations for count
  const uniqueFrom = new Set(flatRates.map(r => r.from));
  const uniqueTo = new Set(flatRates.map(r => r.to));

  return (
    <>
      {/* CSS Styles */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-12px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 5px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #bfdbfe;
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #93c5fd;
        }
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: #bfdbfe #f1f5f9;
        }
        .route-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <div ref={dropdownRef} className="relative w-full max-w-3xl mx-auto mb-8">
        {/* Main Dropdown Button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={`
            group relative w-full px-5 py-4 md:px-6 md:py-4.5
            bg-gradient-to-r from-indigo-50 via-blue-50 to-cyan-50
            hover:from-indigo-100 hover:via-blue-100 hover:to-cyan-100
            border-2 ${open ? 'border-indigo-500 shadow-xl' : 'border-indigo-200 shadow-md hover:shadow-lg'}
            rounded-2xl transition-all duration-300 ease-in-out
            flex items-center justify-between
          `}
        >
          <div className="flex items-center gap-3 md:gap-4">
            <div className="flex-shrink-0 p-2.5 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl shadow-lg">
              <span className="text-white text-xl">🚖</span>
            </div>
            <div className="text-left">
              <h3 className="text-base md:text-lg font-bold text-gray-800 tracking-tight flex items-center gap-2">
                Flat Rates
                <span className="text-xs font-medium bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
                  {flatRates.length}
                </span>
              </h3>
              <p className="text-xs md:text-sm text-gray-600 font-medium">
                {open ? (
                  <span className="text-indigo-600">📍 Check fare prices</span>
                ) : (
                  <span>Look our flat rates</span>
                )}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs font-semibold text-gray-500 bg-white/80 px-3 py-1 rounded-full shadow-sm border border-gray-100">
              {uniqueFrom.size} → {uniqueTo.size}
            </span>
            <div className={`
              p-2 rounded-full bg-white shadow-sm border border-gray-100
              transition-all duration-300 transform
              ${open ? 'rotate-180 bg-indigo-50 border-indigo-200' : 'rotate-0'}
            `}>
              {open ? (
                <ChevronUp className="h-4 w-4 md:h-5 md:w-5 text-indigo-600" />
              ) : (
                <ChevronDown className="h-4 w-4 md:h-5 md:w-5 text-indigo-600" />
              )}
            </div>
          </div>
        </button>

        {/* Dropdown Content */}
        {open && (
          <div className="absolute top-full left-0 right-0 mt-3 z-50">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-slideDown">
              
              {/* Search Bar - Removed autoFocus */}
              <div className="p-4 bg-gradient-to-br from-indigo-50/50 via-blue-50/30 to-cyan-50/50 border-b border-gray-100">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-indigo-400 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search by from or to location..."
                    value={search}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
                    onFocus={handleSearchFocus}
                    className="w-full pl-10 md:pl-12 pr-4 py-2.5 md:py-3 bg-white rounded-xl border-2 border-gray-200
                      focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 focus:outline-none
                      transition-all duration-200 text-sm md:text-base text-gray-700 placeholder-gray-400 font-medium
                      cursor-text"
                    onClick={(e) => e.stopPropagation()}
                  />
                  {search && (
                    <button
                      onClick={() => setSearch("")}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      type="button"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* Results */}
              <div className="max-h-72 md:max-h-80 overflow-y-auto scrollbar-thin">
                {filteredRates.length === 0 ? (
                  <div className="p-8 md:p-10 text-center">
                    <div className="text-5xl mb-4">🔍</div>
                    <p className="text-gray-600 font-semibold text-base md:text-lg">No routes found</p>
                    <p className="text-sm text-gray-400 mt-1">Try adjusting your search terms</p>
                    <button
                      onClick={() => setSearch("")}
                      className="mt-4 text-sm text-indigo-600 font-medium hover:text-indigo-700 underline-offset-2 hover:underline transition-colors"
                      type="button"
                    >
                      Clear search
                    </button>
                  </div>
                ) : (
                  <div className="p-2 md:p-3">
                    <div className="px-3 py-1.5 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {filteredRates.length} {filteredRates.length === 1 ? 'route' : 'routes'} found
                    </div>
                    {filteredRates.map((route: Route, index: number) => (
                      <div
                        key={index}
                        className="group relative mx-0.5 my-1 px-3 md:px-4 py-2.5 md:py-3 rounded-xl
                          hover:bg-gradient-to-r hover:from-indigo-50 hover:via-blue-50 hover:to-cyan-50
                          transition-all duration-200 cursor-pointer
                          flex items-center justify-between
                          border-2 border-transparent hover:border-indigo-200
                          hover:shadow-sm"
                      >
                        <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
                          <div className="flex-shrink-0">
                            <MapPin className="h-4 w-4 text-indigo-400 group-hover:text-indigo-600 transition-colors" />
                          </div>
                          <div className="flex items-center gap-1.5 md:gap-2 flex-wrap">
                            <span className="font-semibold text-sm md:text-base text-gray-800 group-hover:text-indigo-700 transition-colors">
                              {route.from}
                            </span>
                            <span className="text-indigo-400 font-light text-xs md:text-sm mx-0.5">→</span>
                            <span className="font-semibold text-sm md:text-base text-gray-800 group-hover:text-indigo-700 transition-colors">
                              {route.to}
                            </span>
                          </div>
                        </div>
                        <div className="flex-shrink-0 ml-2 md:ml-3">
                          <span className="px-3 md:px-4 py-1.5 md:py-2 bg-gradient-to-r from-indigo-500 to-blue-600 
                            text-white font-bold rounded-full text-xs md:text-sm 
                            shadow-md group-hover:shadow-lg transition-all
                            flex items-center gap-1">
                            <span className="text-[10px] md:text-xs font-normal opacity-80">CAD</span>
                            ${route.fare}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-4 py-3 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span className="font-medium">
                  🗺️ {uniqueFrom.size} origins · {uniqueTo.size} destinations
                </span>
                <span className="font-medium text-indigo-600">
                  ${Math.min(...flatRates.map(r => r.fare))} – ${Math.max(...flatRates.map(r => r.fare))} CAD
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}