import { useMemo, useState } from "react";
import { fareGroups } from "../components/Fares";
import type { FareOption } from "../components/Fares";
import { ui } from "../components/ui";

const inputClass =
  "w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-black focus:outline-none focus:ring-2 focus:ring-[#F0B010]";

export default function FareList({ onPick }: { onPick: (option: FareOption) => void }) {
  const [filter, setFilter] = useState("");

  const groups = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return fareGroups;
    return fareGroups
      .map((g) => ({
        ...g,
        options: g.options.filter(
          (o) => o.location.toLowerCase().includes(q) || g.name.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.options.length > 0);
  }, [filter]);

  const total = groups.reduce((n, g) => n + g.options.length, 0);

  return (
    <details className="mt-6 border-t border-neutral-200 pt-4">
      <summary className={`cursor-pointer rounded text-sm font-semibold text-neutral-900 ${ui.focus}`}>
        Browse all fares
      </summary>

      <div className="mt-4">
        <label htmlFor="fare-filter" className="sr-only">
          Filter the fare list
        </label>
        <input
          id="fare-filter"
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.preventDefault();
          }}
          placeholder="Filter by community"
          autoComplete="off"
          className={inputClass}
        />

        <div className="mt-4 max-h-[28rem] overflow-y-auto rounded-lg border border-neutral-200">
          <div className="sticky top-0 z-10 grid grid-cols-[1fr_5rem_5rem] gap-3 border-b border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium leading-tight text-neutral-600">
            <span>Community</span>
            <span className="text-right">From airport</span>
            <span className="text-right">To airport</span>
          </div>

          {groups.length === 0 && (
            <p className="px-4 py-6 text-sm text-neutral-600">No community matches that search.</p>
          )}

          {groups.map((g) => (
            <div key={g.name}>
              <h3 className="bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-900">
                {g.name}
              </h3>
              <ul className="divide-y divide-neutral-100">
                {g.options.map((o) => (
                  <li key={o.id}>
                    <button
                      type="button"
                      onClick={() => onPick(o)}
                      className={`grid w-full grid-cols-[1fr_5rem_5rem] gap-3 px-4 py-2.5 text-left text-sm hover:bg-neutral-50 ${ui.focus}`}
                    >
                      <span className="text-neutral-800">{o.location}</span>
                      <span className="text-right font-semibold text-neutral-900">${o.fromAirport}</span>
                      <span className="text-right font-semibold text-neutral-900">${o.toAirport}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs text-neutral-500">
          {total} communities. Prices in CAD, HST included. Tap a row to use it.
        </p>
      </div>
    </details>
  );
}