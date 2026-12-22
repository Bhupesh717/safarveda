import { Briefcase, Check, Shield, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buildInquiryHref } from "@/lib/utils";
import type { FleetVehicle } from "@/types/travel";

interface VehicleCardProps {
  vehicle: FleetVehicle;
  onInquire?: (vehicle: FleetVehicle) => void;
}

export function VehicleCard({ vehicle, onInquire }: VehicleCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-line/80 shadow-[0_6px_28px_rgba(23,20,18,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_46px_rgba(23,20,18,0.09)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
        <Image
          src={vehicle.image}
          alt={`${vehicle.name} — chauffeur-driven ${vehicle.category} in India`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <Badge variant="glass">{vehicle.category}</Badge>
          {vehicle.badge && <Badge variant="dark">{vehicle.badge}</Badge>}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-serif text-2xl font-medium text-ink leading-snug">
          {vehicle.name}
        </h3>
        <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-peacock">
          {vehicle.idealFor}
        </p>

        <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-2">
          {vehicle.summary}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-2xl bg-sand/75 p-3.5 text-xs text-ink-soft">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-terracotta shrink-0" />
            <span>{vehicle.passengerCapacity}</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-terracotta shrink-0" />
            <span className="truncate">{vehicle.luggageCapacity}</span>
          </div>
        </div>

        <ul className="mt-4 space-y-1.5">
          {vehicle.features.slice(0, 3).map((feat) => (
            <li key={feat} className="flex items-start gap-2 text-xs text-ink-soft">
              <Check className="h-3.5 w-3.5 text-peacock shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-line/70 mt-5">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted">
            <Shield className="h-3.5 w-3.5 text-peacock" />
            Chauffeur Included
          </span>

          {onInquire ? (
            <button
              type="button"
              onClick={() => onInquire(vehicle)}
              className="inline-flex items-center justify-center rounded-full bg-ink px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-terracotta cursor-pointer"
            >
              Request This Vehicle
            </button>
          ) : (
            <Link
              href={buildInquiryHref({
                type: "car-rental",
                item: vehicle.slug,
                name: vehicle.name,
              })}
              className="inline-flex items-center justify-center rounded-full bg-ink px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-terracotta"
            >
              Request Quote
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
