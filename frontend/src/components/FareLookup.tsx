import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { business } from "../components/Business";
import { fareFor, fareGroups } from "../components/Fares";
import type { Direction, FareOption } from "../components/Fares";
import { ui } from "../components/ui";

export default function FareLookup() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [direction, setDirection] = useState<Direction>("fromAirport");
  const [selected, setSelected] = useState<FareOption | null>(null);
  const [open, setOpen] = useState(false);

  // Close the list on Escape or when tapping outside the card.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
    };
  }, [open]);

  // After choosing a community, touching the box again shows the full list.
  const filterText =
    selected && query === selected.location ? "" : query.trim().toLowerCase();

  const groups = useMemo(() => {
    if (!filterText) return fareGroups;
    return fareGroups
      .map((g) => ({
        ...g,
        options: g.options.filter(
          (o) =>
            o.location.toLowerCase().includes(filterText) ||
            g.name.toLowerCase().includes(filterText)
        ),
      }))
      .filter((g) => g.options.length > 0);
  }, [filterText]);

  const total = groups.reduce((n, g) => n + g.options.length, 0);

  const choose = (option: FareOption) => {
    setSelected(option);
    setQuery(option.location);
    setOpen(false);
  };

  const bookingHref = selected
    ? `/booking?${new URLSearchParams({
        direction,
        destination: selected.location,
      }).toString()}`
    : "/booking";

  return (
    <div ref={rootRef} className="rounded-xl bg-black p-6 text-white sm:p-8">
      <h3 className="text-2xl font-semibold tracking-tight">Check your fixed fare</h3>
      <p className="mt-2 max-w-xl text-sm text-white/70">
        Tap the box to browse every community, or type to search. Fares are the same for every
        vehicle and include HST.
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
              direction === value ? "bg-[#F0B010] text-black" : "text-white/70 hover:text-white"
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
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              const first = groups[0]?.options[0];
              if (open && filterText && first) choose(first);
            }
          }}
          aria-controls="fare-lookup-list"
          placeholder="Search your community, such as Dartmouth"
          autoComplete="off"
          className={`w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/40 ${ui.focus}`}
        />
      </div>

      {open && (
        <div
          id="fare-lookup-list"
          className="mt-2 max-h-80 overflow-y-auto rounded-md border border-white/15 bg-neutral-950"
        >
          {groups.length === 0 && (
            <p className="px-4 py-4 text-sm text-white/70">
              We couldn&rsquo;t find that community. Call{" "}
              <a href={business.phoneHref} className="text-[#F0B010] underline">
                {business.phone}
              </a>{" "}
              for a quote.
            </p>
          )}

          {groups.map((g) => (
            <div key={g.name}>
              <h4 className="sticky top-0 z-10 bg-neutral-900 px-4 py-2 text-xs font-semibold text-white/70">
                {g.name}
              </h4>
              <ul className="divide-y divide-white/5">
                {g.options.map((o) => (
                  <li key={o.id}>
                    <button
                      type="button"
                      onClick={() => choose(o)}
                      className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-sm hover:bg-white/10 ${ui.focus}`}
                    >
                      <span>{o.location}</span>
                      <span className="shrink-0 font-semibold text-[#F0B010]">
                        ${fareFor(o, direction)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {total > 0 && (
            <p className="border-t border-white/10 px-4 py-2 text-xs text-white/50">
              {total} communities. Prices in CAD, HST included.{" "}
              {direction === "fromAirport" ? "From the airport." : "To the airport."}
            </p>
          )}
        </div>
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
              ${fareFor(selected, direction)}
            </p>
            <p className="mt-1 text-sm text-white/60">HST included. Same fare for every vehicle.</p>
          </div>
          <Link to={bookingHref} className={ui.btnPrimary}>
            Book this ride
          </Link>
        </div>
      )}
    </div>
  );
}