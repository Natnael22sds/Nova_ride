// Single place that turns the flat rates file into something the UI can search and list.
// Adjust the import path to wherever your flat rates file lives.
import { flatRatesData } from "../data/flatRates";
import type { Route } from "../data/flatRates";

export type Direction = "fromAirport" | "toAirport";

export type FareOption = {
  id: string;
  location: string;
  group: string;
  fromAirport: Route["fromAirport"];
  toAirport: Route["toAirport"];
};

// The data file splits zones alphabetically (A-G, H-L...). Customers just see one group.
export function groupLabel(zone: string) {
  if (zone.startsWith("Long")) return "Long distance";
  if (zone.startsWith("Other")) return "Other communities";
  return zone;
}

export const fareOptions: FareOption[] = flatRatesData.flatMap((zone) =>
  zone.routes.map((route) => ({
    id: `${zone.name}|${route.location}`,
    location: route.location,
    group: groupLabel(zone.name),
    fromAirport: route.fromAirport,
    toAirport: route.toAirport,
  }))
);

export function searchFares(query: string, limit = 8): FareOption[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return fareOptions.filter((o) => o.location.toLowerCase().includes(q)).slice(0, limit);
}

export function findFare(location: string): FareOption | undefined {
  return fareOptions.find((o) => o.location === location);
}

export function fareFor(option: FareOption, direction: Direction) {
  return option[direction];
}

export type FareGroup = { name: string; options: FareOption[] };

const SORTED_GROUPS = new Set(["Other communities", "Long distance"]);

export const fareGroups: FareGroup[] = (() => {
  const map = new Map<string, FareOption[]>();
  fareOptions.forEach((o) => {
    if (!map.has(o.group)) map.set(o.group, []);
    map.get(o.group)!.push(o);
  });
  return Array.from(map, ([name, options]) => ({
    name,
    options: SORTED_GROUPS.has(name)
      ? [...options].sort((a, b) => a.location.localeCompare(b.location))
      : options,
  }));
})();