"use client";

import { Loader2, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { DestinationCard } from "@/components/cards/destination-card";
import { fetchDestinationsClient } from "@/lib/api/services";
import type { Destination, RegionInfo, RegionSlug } from "@/types/travel";

interface DestinationsBrowserProps {
  initialDestinations: Destination[];
  regions: RegionInfo[];
  initialRegion?: string;
}

export function DestinationsBrowser({
  initialDestinations,
  regions,
  initialRegion = "all",
}: DestinationsBrowserProps) {
  const [region, setRegion] = useState<RegionSlug | "all">(
    (initialRegion as RegionSlug | "all") || "all"
  );
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<Destination[]>(
    initialRegion && initialRegion !== "all"
      ? initialDestinations.filter((d) => d.region === initialRegion)
      : initialDestinations
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetchDestinationsClient({
          region,
          q: search.trim() || undefined,
        });
        if (active) setItems(res.data);
      } catch {
        // Fallback to instant client filter of SSR dataset if network interrupted
        if (active) {
          const q = search.trim().toLowerCase();
          setItems(
            initialDestinations.filter((d) => {
              if (region !== "all" && d.region !== region) return false;
              if (q && !`${d.name} ${d.state} ${d.tagline}`.toLowerCase().includes(q)) {
                return false;
              }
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
  }, [region, search, initialDestinations]);

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="rounded-3xl bg-white border border-line p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Jaipur, Kerala, Ladakh, Varanasi..."
              className="w-full rounded-full border border-line bg-ivory/60 pl-10 pr-10 py-2.5 text-sm text-ink placeholder:text-muted/75 focus:border-terracotta focus:bg-white focus:outline-none"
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

          <div className="flex items-center gap-2 text-xs text-muted">
            {loading && <Loader2 className="h-3.5 w-3.5 animate-spin text-terracotta" />}
            <span>
              Showing <strong className="text-ink">{items.length}</strong> destinations across India
            </span>
          </div>
        </div>

        {/* Region Pills */}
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
            All India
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

      {/* Results Grid */}
      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line bg-white p-12 text-center">
          <h3 className="font-serif text-3xl text-ink">No matching destinations found</h3>
          <p className="mt-2 text-sm text-muted">
            Try clearing your search or selecting &ldquo;All India&rdquo; to browse our full atlas.
          </p>
          <button
            type="button"
            onClick={() => {
              setRegion("all");
              setSearch("");
            }}
            className="mt-5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-terracotta transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((dest, idx) => (
            <DestinationCard key={dest.id} destination={dest} priority={idx < 3} />
          ))}
        </div>
      )}
    </div>
  );
}
