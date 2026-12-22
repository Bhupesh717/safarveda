import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildInquiryHref } from "@/lib/utils";
import type { FleetVehicle } from "@/types/travel";

export function FleetPreview({ vehicles }: { vehicles: FleetVehicle[] }) {
  return (
    <section className="py-20 sm:py-28 bg-peacock text-ivory editorial-grain relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -right-40 h-[420px] w-[420px] rounded-full bg-brass/10 blur-3xl" />

      <Container size="wide" className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <Reveal>
            <SectionHeading
              eyebrow="Owned Private Fleet"
              title="Travel India With Our Chauffeur-Driven Fleet"
              description="Every sedan, Toyota Innova Crysta, Force Urbania, and luxury coach is maintained in-house and paired with veteran, background-verified chauffeurs who know India's highways like home."
              tone="light"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink href="/car-rental" variant="light" size="lg">
              Explore Full Car Rental Fleet
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {vehicles.slice(0, 4).map((vehicle) => (
            <StaggerItem key={vehicle.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white/7 border border-white/15 backdrop-blur-sm transition-all duration-500 hover:bg-white/12 hover:-translate-y-1">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-peacock-dark">
                  <Image
                    src={vehicle.image}
                    alt={`${vehicle.name} chauffeur car rental India`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="glass">{vehicle.category}</Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-2xl font-medium text-ivory leading-snug">
                    {vehicle.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-brass uppercase tracking-[0.14em]">
                    {vehicle.passengerCapacity}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-ivory/75 line-clamp-2">
                    {vehicle.idealFor}
                  </p>

                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-white/10 mt-5">
                    <span className="inline-flex items-center gap-1 text-[11px] text-ivory/75">
                      <CheckCircle2 className="h-3.5 w-3.5 text-brass" />
                      Chauffeur Included
                    </span>
                    <Link
                      href={buildInquiryHref({
                        type: "car-rental",
                        item: vehicle.slug,
                        name: vehicle.name,
                      })}
                      className="text-xs font-semibold text-brass hover:text-ivory transition-colors"
                    >
                      Inquire →
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal delay={0.15}>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-3xl border border-white/15 bg-white/5 p-5 sm:p-6 text-sm text-ivory/85">
            {[
              "Airport transfers, outstation intercity drops & multi-week tours",
              "GPS-tracked vehicles with 24/7 Jaipur concierge dispatch",
              "No public tariff sheet — personalized quote sent via inquiry",
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5">
                <ShieldCheck className="h-4.5 w-4.5 text-brass shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
