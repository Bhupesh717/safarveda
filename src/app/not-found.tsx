import { Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="min-h-[76vh] pt-32 pb-20 bg-sand/45 flex items-center">
      <Container size="narrow" className="text-center space-y-5">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-peacock/10 text-peacock">
          <Compass className="h-7 w-7" />
        </span>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
          404 · Route Not Found
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl font-medium text-ink">
          This path isn&rsquo;t on our map
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-md mx-auto">
          Explore our curated destinations across India, browse private itineraries, or check
          our chauffeur-driven fleet.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <ButtonLink href="/destinations">Explore Destinations</ButtonLink>
          <ButtonLink href="/packages" variant="outline">
            View Packages
          </ButtonLink>
          <ButtonLink href="/car-rental" variant="ghost">
            Car Rental
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
