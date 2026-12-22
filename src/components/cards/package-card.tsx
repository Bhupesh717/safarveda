import { ArrowRight, Clock, Map, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buildInquiryHref } from "@/lib/utils";
import type { TourPackage } from "@/types/travel";

interface PackageCardProps {
  pkg: TourPackage;
  priority?: boolean;
}

export function PackageCard({ pkg, priority = false }: PackageCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-line/80 shadow-[0_6px_28px_rgba(23,20,18,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_46px_rgba(23,20,18,0.09)]">
      <Link
        href={`/packages/${pkg.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-sand block"
      >
        <Image
          src={pkg.image}
          alt={`${pkg.title} — ${pkg.subtitle}`}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <Badge variant="glass">{pkg.regionLabel}</Badge>
          <span className="inline-flex items-center gap-1 rounded-full bg-ivory/95 px-3 py-1 text-[11px] font-semibold text-ink shadow-sm">
            <Clock className="h-3 w-3 text-terracotta" />
            {pkg.durationLabel}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 mb-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
            {pkg.pace} Pace
          </span>
          <span className="text-line">•</span>
          <span className="text-[11px] font-medium text-muted">
            Best: {pkg.bestSeason}
          </span>
        </div>

        <Link href={`/packages/${pkg.slug}`}>
          <h3 className="font-serif text-2xl font-medium text-ink leading-snug transition-colors group-hover:text-terracotta">
            {pkg.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
          {pkg.subtitle}
        </p>

        <div className="mt-4 flex items-start gap-2 rounded-2xl bg-sand/75 px-3.5 py-2.5 text-xs text-ink-soft">
          <Map className="h-3.5 w-3.5 text-peacock shrink-0 mt-0.5" />
          <span className="line-clamp-1">{pkg.route.join(" → ")}</span>
        </div>

        {/* Strictly no pricing — inquiry-first CTA */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-line/70 mt-5">
          <Link
            href={`/packages/${pkg.slug}`}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft hover:text-ink transition-colors inline-flex items-center gap-1"
          >
            View Itinerary
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <Link
            href={buildInquiryHref({
              type: "package",
              item: pkg.slug,
              name: pkg.title,
            })}
            className="inline-flex items-center gap-1.5 rounded-full bg-terracotta/10 px-3.5 py-1.5 text-xs font-semibold text-terracotta-dark transition-colors hover:bg-terracotta hover:text-ivory"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Inquire Now
          </Link>
        </div>
      </div>
    </article>
  );
}
