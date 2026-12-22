"use client";

import { useState } from "react";
import { VehicleCard } from "@/components/cards/vehicle-card";
import { InquiryModal } from "@/components/forms/inquiry-modal";
import type { FleetVehicle, VehicleCategory } from "@/types/travel";

const CATEGORIES: Array<{ label: string; value: VehicleCategory | "all" }> = [
  { label: "All Vehicles", value: "all" },
  { label: "Sedan (1–3)", value: "Sedan" },
  { label: "SUV / MPV (1–5)", value: "SUV / MPV" },
  { label: "Luxury Van (6–16)", value: "Luxury Van" },
  { label: "Deluxe Coach (18+)", value: "Deluxe Coach" },
];

export function FleetBrowser({ vehicles }: { vehicles: FleetVehicle[] }) {
  const [category, setCategory] = useState<VehicleCategory | "all">("all");
  const [selectedVehicle, setSelectedVehicle] = useState<FleetVehicle | null>(null);

  const filtered =
    category === "all"
      ? vehicles
      : vehicles.filter((v) => v.category === category);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategory(cat.value)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                category === cat.value
                  ? "bg-peacock text-ivory"
                  : "bg-white border border-line text-ink-soft hover:bg-sand"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-muted">
          Showing <strong className="text-ink">{filtered.length}</strong> chauffeur-driven vehicles
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            onInquire={(v) => setSelectedVehicle(v)}
          />
        ))}
      </div>

      <InquiryModal
        open={Boolean(selectedVehicle)}
        onClose={() => setSelectedVehicle(null)}
        type="car-rental"
        itemSlug={selectedVehicle?.slug}
        itemName={selectedVehicle?.name}
        title={selectedVehicle ? `Reserve ${selectedVehicle.name}` : "Reserve Chauffeur Car"}
        subtitle="Share your pickup city, route, and dates — our fleet desk responds with a custom availability & route plan."
      />
    </div>
  );
}
