"use client";

import { Loader2, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PackageCard } from "@/components/cards/package-card";
import { CustomSelect, type SelectOption } from "@/components/ui/custom-select";
import { fetchPackagesClient } from "@/lib/api/services";
import type { RegionInfo, RegionSlug, TourPackage } from "@/types/travel";

const PACE_OPTIONS: SelectOption[] = [
  { value: "all", label: "Any Travel Pace" },
  { value: "Relaxed", label: "Relaxed Pace" },
  { value: "Balanced", label: "Balanced Pace" },
  { value: "Active", label: "Active / Adventure" },
];

const DURATION_FILTER_OPTIONS: SelectOption[] = [
  { value: "all", label: "Any Duration" },
  { value: "6", label: "Up to 6 Days" },
  { value: "8", label: "Up to 8 Days" },
  { value: "11", label: "Up to 11 Days" },
];

interface PackagesBrowserProps {
  initialPackages: TourPackage[];
  regions: RegionInfo[];
  initialRegion?: string;
}

export function PackagesBrowser({
  initialPackages,
  regions,
  initialRegion = "all",
}: PackagesBrowserProps) {
  const [region, setRegion] = useState<RegionSlug | "all">(
    (initialRegion as RegionSlug | "all") || "all"
  );
  const [pace, setPace] = useState<TourPackage["pace"] | "all">("all");
  const [maxDays, setMaxDays] = useState<number | undefined>(undefined);
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<TourPackage[]>(initialPackages);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetchPackagesClient({
          region,
          pace,
          maxDays,
          q: search.trim() || undefined,
        });
        if (active) setItems(res.data);
      } catch {
        if (active) {
          const q = search.trim().toLowerCase();
          setItems(
            initialPackages.filter((p) => {
              if (region !== "all" && p.region !== region) return false;
              if (pace !== "all" && p.pace !== pace) return false;
              if (maxDays && p.days > maxDays) return false;
              if (q && !`${p.title} ${p.route.join(" ")}`.toLowerCase().includes(q)) return false;
              return true;
            })
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [region, pace, maxDays, search, initialPackages]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-white border border-line p-4 sm:p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="relative md:col-span-5">
            <Search className="h-4 w-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Golden Triangle, Rajasthan, Safari..."
              className="w-full rounded-full border border-line bg-ivory/60 pl-10 pr-9 py-2.5 text-sm text-ink placeholder:text-muted/75 focus:border-terracotta focus:bg-white focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <CustomSelect
              compact
              value={pace}
              onChange={(val) => setPace(val as TourPackage["pace"] | "all")}
              options={PACE_OPTIONS}
              ariaLabel="Filter by pace"
              leadingIcon={<SlidersHorizontal className="h-3.5 w-3.5 text-muted" />}
              triggerClassName="rounded-full"
            />
          </div>

          <div className="md:col-span-2">
            <CustomSelect
              compact
              value={maxDays ? String(maxDays) : "all"}
              onChange={(val) => setMaxDays(val === "all" ? undefined : Number(val))}
              options={DURATION_FILTER_OPTIONS}
              ariaLabel="Filter by duration"
              triggerClassName="rounded-full"
            />
          </div>

          <div className="md:col-span-2 flex items-center justify-end gap-2 text-xs text-muted">
            {loading && <Loader2 className="h-3.5 w-3.5 animate-spin text-terracotta" />}
            <span>
              <strong className="text-ink">{items.length}</strong> itineraries
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setRegion("all")}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              region === "all"
                ? "bg-ink text-ivory"
                : "bg-sand/80 text-ink-soft hover:bg-sand-deep/70"
            }`}
          >
            All Regions
          </button>
          {regions.map((r) => (
            <button
              key={r.slug}
              type="button"
              onClick={() => setRegion(r.slug)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                region === r.slug
                  ? "bg-terracotta text-ivory"
                  : "bg-sand/80 text-ink-soft hover:bg-sand-deep/70"
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line bg-white p-12 text-center">
          <h3 className="font-serif text-3xl text-ink">No matching packages</h3>
          <p className="mt-2 text-sm text-muted">
            Every route can be custom-built from scratch — reset filters or send us your wish list.
          </p>
          <button
            type="button"
            onClick={() => {
              setRegion("all");
              setPace("all");
              setMaxDays(undefined);
              setSearch("");
            }}
            className="mt-5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-terracotta transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((pkg, idx) => (
            <PackageCard key={pkg.id} pkg={pkg} priority={idx < 3} />
          ))}
        </div>
      )}
    </div>
  );
}
