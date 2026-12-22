import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Destination } from "@/types/travel";

interface DestinationCardProps {
  destination: Destination;
  priority?: boolean;
}

export function DestinationCard({ destination, priority = false }: DestinationCardProps) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-line/80 shadow-[0_6px_28px_rgba(23,20,18,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_46px_rgba(23,20,18,0.09)] hover:border-sand-deep"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.state} — ${destination.tagline}`}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />
        <div className="absolute top-4 left-4">
          <Badge variant="glass">{destination.regionLabel}</Badge>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-ivory">
          <div>
            <p className="flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-ivory/85">
              <MapPin className="h-3 w-3" />
              {destination.state}
            </p>
            <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium leading-tight">
              {destination.name}
            </h3>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/25 transition-all duration-300 group-hover:bg-ivory group-hover:text-ink">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-muted line-clamp-2">
          {destination.summary}
        </p>

        <div className="mt-5 pt-4 border-t border-line/70 flex items-center justify-between text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-terracotta" />
            {destination.bestTime}
          </span>
          <span className="font-medium text-peacock">{destination.idealDuration}</span>
        </div>
      </div>
    </Link>
  );
}
