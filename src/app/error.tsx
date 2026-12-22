"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("SafarVeda error boundary:", error);
  }, [error]);

  return (
    <section className="min-h-[72vh] pt-32 pb-20 bg-ivory flex items-center">
      <Container size="narrow" className="text-center space-y-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
          Temporary Detour
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink">
          Something interrupted this page
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-md mx-auto">
          Please try refreshing the route, or return to our homepage to keep exploring India.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button onClick={() => reset()}>Try Again</Button>
          <ButtonLink href="/" variant="outline">
            Return Home
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
