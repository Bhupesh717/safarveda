import { ArrowRight, Sparkles } from "lucide-react";
import { PackageCard } from "@/components/cards/package-card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { TourPackage } from "@/types/travel";

export function SignaturePackages({ packages }: { packages: TourPackage[] }) {
  return (
    <section className="py-20 sm:py-28 bg-sand/70 border-y border-line/70">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal>
            <SectionHeading
              eyebrow="Tailor-Made Itineraries"
              title="Signature India Journeys"
              description="Thoughtfully paced route inspirations — never rigid group buses, never generic prices online. Tell us you're interested and we tailor every stay, guide, and drive around you."
            />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-line px-3.5 py-2 text-xs font-medium text-ink-soft">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" />
              Inquiry-Based Custom Proposals
            </span>
            <ButtonLink href="/packages" variant="secondary">
              View All Packages
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <StaggerItem key={pkg.id}>
              <PackageCard pkg={pkg} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
