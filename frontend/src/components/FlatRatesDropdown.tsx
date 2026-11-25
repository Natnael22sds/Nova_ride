import React, { useMemo, useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { flatRatesData, type ZoneData, type Route } from "../data/flatRates";

interface FareRow {
  location: string;
  fromAirport: number | string;
  toAirport: number | string;
  zone: string; 
}

export default function FlatRatesDropdown() {
  const [open, setOpen] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Convert data to flat rows
  const fareRows = useMemo<FareRow[]>(() => {
    const rows: FareRow[] = [];

    flatRatesData.forEach((zone: ZoneData) => {
      zone.routes.forEach((route: Route) => {
        rows.push({
          location: route.location,
          fromAirport: route.fromAirport,
          toAirport: route.toAirport,
          zone: zone.name,
        });
      });
    });

    return rows;
  }, []);

  // Filter rows based on search
  const filteredRows = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return fareRows;
    }

    return fareRows.filter(
      (row) =>
        row.location.toLowerCase().includes(value) ||
        row.zone.toLowerCase().includes(value)
    );
  }, [fareRows, search]);

  // Group filtered rows by zone for display
  const filteredZones = useMemo(() => {
    const zoneMap = new Map<string, FareRow[]>();

    filteredRows.forEach((row) => {
      if (!zoneMap.has(row.zone)) {
        zoneMap.set(row.zone, []);
      }
      zoneMap.get(row.zone)!.push(row);
    });

    return Array.from(zoneMap.entries()).map(([name, routes]) => ({
      name,
      routes,
    }));
  }, [filteredRows]);

  return (
    <>
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .flat-rate-animation {
          animation: slideDown 0.25s ease-out;
        }

        .flat-rate-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .flat-rate-scroll::-webkit-scrollbar-track {
          background: #f1f5f9;
        }

        .flat-rate-scroll::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }

        .flat-rate-scroll {
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 #f1f5f9;
        }

        .zone-title {
          font-size: 22px;
          font-weight: 800;
          color: #111827;
          display: inline-block;
          border-bottom: 3px solid #111827;
          padding-bottom: 3px;
          margin-top: 12px;
        }

        .location-row:hover {
          background: #f9fafb;
        }
      `}</style>

      <div
        ref={dropdownRef}
        className="relative w-full max-w-4xl mx-auto mb-8"
      >
        {/* ============================= */}
        {/* MAIN DROPDOWN BUTTON */}
        {/* ============================= */}

        <button
          type="button"
          onClick={() => {
            setOpen((previous) => !previous);

            setTimeout(() => {
              if (!open) {
                searchInputRef.current?.focus();
              }
            }, 100);
          }}
          className={`
            w-full
            px-5 py-4
            md:px-6 md:py-5
            bg-white
            border-2
            ${
              open
                ? "border-gray-800 shadow-xl"
                : "border-gray-200 shadow-md hover:border-gray-400"
            }
            rounded-xl
            transition-all
            duration-200
            flex
            items-center
            justify-between
          `}
        >
          <div className="text-left">
            <h3 className="text-base md:text-lg font-bold text-gray-900">
              Discover Fare Prices
            </h3>

            <p className="text-xs md:text-sm text-gray-500 mt-1">
              From Airport • To Airport
            </p>
          </div>

          <div
            className={`
              p-2
              rounded-full
              bg-gray-100
              transition-transform
              duration-200
              ${open ? "rotate-180" : ""}
            `}
          >
            {open ? (
              <ChevronUp className="h-5 w-5 text-gray-700" />
            ) : (
              <ChevronDown className="h-5 w-5 text-gray-700" />
            )}
          </div>
        </button>

        {/* ============================= */}
        {/* DROPDOWN */}
        {/* ============================= */}

        {open && (
          <div className="absolute top-full left-0 right-0 mt-2 z-50">
            <div
              className="
                bg-white
                rounded-xl
                shadow-2xl
                border
                border-gray-200
                overflow-hidden
                flat-rate-animation
              "
            >
              {/* ============================= */}
              {/* SEARCH */}
              {/* ============================= */}

              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="relative">
                  <Search
                    className="
                      absolute
                      left-3
                      top-1/2
                      -translate-y-1/2
                      h-5
                      w-5
                      text-gray-400
                    "
                  />

                  <input
                    ref={searchInputRef}
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    placeholder="Search Halifax, Dartmouth, Bedford..."
                    className="
                      w-full
                      pl-10
                      pr-4
                      py-3
                      bg-white
                      border
                      border-gray-300
                      rounded-lg
                      text-sm
                      text-gray-800
                      placeholder-gray-400
                      outline-none
                      focus:border-gray-700
                      focus:ring-2
                      focus:ring-gray-200
                    "
                  />

                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        text-gray-400
                        hover:text-gray-700
                      "
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              {/* ============================= */}
              {/* TABLE */}
              {/* ============================= */}

              <div className="max-h-[420px] overflow-y-auto flat-rate-scroll">
                {filteredZones.length === 0 ? (
                  <div className="py-10 text-center">
                    <Search className="mx-auto h-8 w-8 text-gray-300" />

                    <p className="mt-3 font-semibold text-gray-600">
                      No location found
                    </p>

                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="
                        mt-2
                        text-sm
                        text-blue-600
                        hover:underline
                      "
                    >
                      Clear search
                    </button>
                  </div>
                ) : (
                  <div className="p-3 md:p-4">
                    <table className="w-full border-collapse">
                      {/* ============================= */}
                      {/* HEADER */}
                      {/* ============================= */}

                      <thead>
                        <tr className="border-b-2 border-gray-900">
                          <th className="px-4 py-4 text-left text-lg font-bold text-gray-900">
                            Locations
                          </th>

                          <th className="px-4 py-4 text-center text-lg font-bold text-gray-900">
                            From Airport
                          </th>

                          <th className="px-4 py-4 text-center text-lg font-bold text-gray-900">
                            To Airport
                          </th>
                        </tr>
                      </thead>

                      {/* ============================= */}
                      {/* BODY */}
                      {/* ============================= */}

                      <tbody>
                        {filteredZones.map((zone, zoneIndex) => (
                          <React.Fragment key={`zone-${zoneIndex}`}>
                            {/* Zone Header */}
                            <tr className="bg-white">
                              <td
                                colSpan={3}
                                className="pt-5 pb-2 px-4"
                              >
                                <div className="inline-block">
                                  <h3 className="text-xl font-extrabold text-gray-900 tracking-wide">
                                    {zone.name}
                                  </h3>

                                  <div className="h-[3px] bg-gray-900 rounded-full mt-1 w-full"></div>
                                </div>
                              </td>
                            </tr>

                            {/* Locations */}
                            {zone.routes.map((row, routeIndex) => (
                              <tr
                                key={`${zoneIndex}-${routeIndex}`}
                                className="border-b border-gray-100 hover:bg-gray-50"
                              >
                                {/* Location */}
                                <td className="px-4 py-3 text-sm text-gray-800">
                                  <div className="flex items-center gap-2">
                                    <span className="text-gray-500">•</span>
                                    <span>{row.location}</span>
                                  </div>
                                </td>

                                {/* From Airport */}
                                <td className="px-4 py-3 text-center">
                                  <span className="font-semibold text-gray-900">
                                    ${row.fromAirport}
                                  </span>
                                </td>

                                {/* To Airport */}
                                <td className="px-4 py-3 text-center">
                                  <span className="font-semibold text-gray-900">
                                    ${row.toAirport}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* ============================= */}
              {/* FOOTER */}
              {/* ============================= */}

              <div
                className="
                  px-4
                  py-3
                  bg-gray-50
                  border-t
                  border-gray-200
                  flex
                  items-center
                  justify-between
                  gap-3
                "
              >
                <span className="text-xs text-gray-500">
                  {filteredRows.length} locations
                </span>

                <span className="text-xs font-medium text-gray-600">
                  Prices in CAD
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}