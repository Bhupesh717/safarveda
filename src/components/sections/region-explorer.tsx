import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { RegionInfo } from "@/types/travel";

export function RegionExplorer({ regions }: { regions: RegionInfo[] }) {
  return (
    <section className="py-20 sm:py-28 bg-ivory">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal>
            <SectionHeading
              eyebrow="Pan-India Atlas"
              title="Every Corner of India, Curated by Region"
              description="Explore sandstone desert kingdoms, lush palm backwaters, snow-crowned passes, and quiet artisan frontiers — each designed at an unhurried private pace."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink href="/destinations" variant="outline">
              Browse All Destinations
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {regions.map((region) => (
            <StaggerItem key={region.slug}>
              <Link
                href={`/destinations?region=${region.slug}`}
                className="group relative flex flex-col justify-end overflow-hidden rounded-3xl aspect-[4/5] bg-ink shadow-[0_10px_30px_rgba(23,20,18,0.08)]"
              >
                <Image
                  src={region.image}
                  alt={`${region.name} — ${region.shortTagline}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/28 to-transparent transition-opacity duration-500" />

                <div className="relative z-10 p-6 text-ivory">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brass mb-1.5">
                    {region.bestMonths}
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-3xl font-medium leading-none">
                        {region.name}
                      </h3>
                      <p className="mt-2 text-xs text-ivory/80 line-clamp-2">
                        {region.signaturePlaces.slice(0, 4).join(" · ")}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-all duration-300 group-hover:bg-ivory group-hover:text-ink">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
