import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
// Adjust this path to wherever your flat rates file lives.
import { flatRatesData } from "../data/flatRates";
import { business } from "../components/Business";
import { ui } from "../components/ui";

type Direction = "fromAirport" | "toAirport";

type FareOption = {
  id: string;
  location: string;
  group: string;
  fromAirport: number;
  toAirport: number;
};

function groupLabel(zone: string) {
  if (zone.startsWith("Long")) return "Long distance";
  if (zone.startsWith("Other")) return "Halifax region";
  return zone;
}

export default function FareLookup() {
  const [query, setQuery] = useState("");
  const [direction, setDirection] = useState<Direction>("fromAirport");
  const [selected, setSelected] = useState<FareOption | null>(null);

  const options = useMemo<FareOption[]>(
    () =>
      flatRatesData.flatMap((zone) =>
        zone.routes.map((route) => ({
          id: `${zone.name}|${route.location}`,
          location: route.location,
          group: groupLabel(zone.name),
          fromAirport: route.fromAirport,
          toAirport: route.toAirport,
        }))
      ),
    []
  );

  const trimmed = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (trimmed.length < 2) return [];
    return options
      .filter((o) => o.location.toLowerCase().includes(trimmed))
      .slice(0, 8);
  }, [trimmed, options]);

  const bookingHref = selected
    ? `/booking?${new URLSearchParams({
        direction,
        destination: selected.location,
      }).toString()}`
    : "/booking";

  const choose = (option: FareOption) => {
    setSelected(option);
    setQuery(option.location);
  };

  return (
    <div className="rounded-xl bg-black p-6 text-white sm:p-8">
      <h3 className="text-2xl font-semibold tracking-tight">Check your fixed fare</h3>
      <p className="mt-2 max-w-xl text-sm text-white/70">
        Search your community. Fares are the same for every vehicle and include HST.
      </p>

      <div
        role="group"
        aria-label="Trip direction"
        className="mt-6 inline-flex rounded-md border border-white/20 p-1"
      >
        {(
          [
            ["fromAirport", "From the airport"],
            ["toAirport", "To the airport"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={direction === value}
            onClick={() => setDirection(value)}
            className={`rounded px-4 py-2 text-sm font-medium transition-colors ${ui.focus} ${
              direction === value
                ? "bg-[#F0B010] text-black"
                : "text-white/70 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <label htmlFor="fare-search" className="sr-only">
          Search your community
        </label>
        <input
          id="fare-search"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(null);
          }}
          placeholder="Search your community, such as Dartmouth"
          autoComplete="off"
          className={`w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/40 ${ui.focus}`}
        />
      </div>

      {!selected && matches.length > 0 && (
        <ul className="mt-2 divide-y divide-white/10 rounded-md border border-white/10">
          {matches.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                onClick={() => choose(option)}
                className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-white/10 ${ui.focus}`}
              >
                <span>{option.location}</span>
                <span className="shrink-0 text-xs text-white/50">{option.group}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {!selected && trimmed.length >= 2 && matches.length === 0 && (
        <p className="mt-3 text-sm text-white/70">
          We couldn&rsquo;t find that community. Call{" "}
          <a href={business.phoneHref} className="text-[#F0B010] underline">
            {business.phone}
          </a>{" "}
          for a quote.
        </p>
      )}

      {selected && (
        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div aria-live="polite">
            <p className="text-sm text-white/70">
              {direction === "fromAirport"
                ? `Airport to ${selected.location}`
                : `${selected.location} to the airport`}
            </p>
            <p className="mt-1 text-5xl font-semibold tracking-tight text-[#F0B010]">
              ${selected[direction]}
            </p>
            <p className="mt-1 text-sm text-white/60">
              HST included. Same fare for every vehicle.
            </p>
          </div>
          <Link to={bookingHref} className={ui.btnPrimary}>
            Book this ride
          </Link>
        </div>
      )}
    </div>
  );
}