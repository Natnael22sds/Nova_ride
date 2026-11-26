import { useRef, useState } from "react";
import FareList from "./FareList";
import { business } from "../components/Business";
import { fareFor, findFare, searchFares } from "../components/Fares";
import type { Direction, FareOption } from "../components/Fares";
import { ui } from "../components/ui";

export type FareSelection = {
  community: string;
  direction: Direction;
  amount: FareOption["fromAirport"];
};

const inputClass =
  "w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-black focus:outline-none focus:ring-2 focus:ring-[#F0B010]";

export default function FarePicker({
  initial,
  onChange,
}: {
  initial: FareSelection | null;
  onChange: (fare: FareSelection | null) => void;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const [direction, setDirection] = useState<Direction>(initial?.direction ?? "fromAirport");
  const [query, setQuery] = useState(initial?.community ?? "");
  const [selected, setSelected] = useState<FareOption | null>(
    () => (initial ? findFare(initial.community) ?? null : null)
  );

  const matches = selected ? [] : searchFares(query);
  const trimmed = query.trim();

  const emit = (option: FareOption, dir: Direction) =>
    onChange({ community: option.location, direction: dir, amount: fareFor(option, dir) });

  const choose = (option: FareOption) => {
    setSelected(option);
    setQuery(option.location);
    emit(option, direction);
  };

  const pickFromList = (option: FareOption) => {
    choose(option);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rootRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const changeDirection = (dir: Direction) => {
    setDirection(dir);
    if (selected) emit(selected, dir);
  };

  const clear = () => {
    setSelected(null);
    setQuery("");
    onChange(null);
  };

  return (
    <section ref={rootRef} className="scroll-mt-4 rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-neutral-900">Check your fixed fare</h2>
      <p className="mt-1 text-sm text-neutral-600">
        Search your community and we&rsquo;ll fill in the airport address for you. Fares include HST
        and are the same for every vehicle.
      </p>

      <div
        role="group"
        aria-label="Trip direction"
        className="mt-5 inline-flex rounded-md border border-neutral-300 p-1"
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
            onClick={() => changeDirection(value)}
            className={`rounded px-4 py-2 text-sm font-medium transition-colors ${ui.focus} ${
              direction === value ? "bg-black text-white" : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <label htmlFor="fare-picker-search" className="sr-only">
          Search your community
        </label>
        <input
          id="fare-picker-search"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (selected) {
              setSelected(null);
              onChange(null);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (matches[0]) choose(matches[0]);
            }
          }}
          placeholder="Search your community, such as Dartmouth"
          autoComplete="off"
          className={inputClass}
        />
      </div>

      {matches.length > 0 && (
        <ul className="mt-2 divide-y divide-neutral-100 rounded-md border border-neutral-200">
          {matches.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                onClick={() => choose(option)}
                className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-neutral-50 ${ui.focus}`}
              >
                <span className="text-neutral-900">{option.location}</span>
                <span className="shrink-0 text-xs text-neutral-500">{option.group}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {!selected && trimmed.length >= 2 && matches.length === 0 && (
        <p className="mt-3 text-sm text-neutral-600">
          We couldn&rsquo;t find that community. Call{" "}
          <a href={business.phoneHref} className="font-medium text-neutral-900 underline">
            {business.phone}
          </a>{" "}
          for a quote.
        </p>
      )}

      {selected && (
        <div
          className="mt-5 flex items-end justify-between gap-4 rounded-lg bg-black p-5 text-white"
          aria-live="polite"
        >
          <div>
            <p className="text-sm text-white/70">
              {direction === "fromAirport"
                ? `Airport to ${selected.location}`
                : `${selected.location} to the airport`}
            </p>
            <p className="mt-1 text-4xl font-semibold tracking-tight text-[#F0B010]">
              ${fareFor(selected, direction)}
            </p>
            <p className="mt-1 text-sm text-white/60">
              HST included. Enter your exact address in the form below.
            </p>
          </div>
          <button
            type="button"
            onClick={clear}
            className={`rounded px-1 text-sm text-white/80 underline hover:text-white ${ui.focus}`}
          >
            Change
          </button>
        </div>
      )}

      <FareList onPick={pickFromList} />
    </section>
  );
}