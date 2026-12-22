import Image from "next/image";
import { siteConfig } from "@/config/site";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${siteConfig.name}`}
      className="min-h-[76vh] pt-28 pb-20 px-6 flex flex-col items-center justify-center bg-ivory"
    >
      <div className="mb-5">
        <Image
          src="/logo.svg"
          alt={`${siteConfig.name} — Explore • Plan • Travel`}
          width={340}
          height={117}
          priority
          unoptimized
          className="h-16 sm:h-20 w-auto object-contain animate-pulse"
        />
      </div>
      <div className="h-[2px] w-40 overflow-hidden rounded-full bg-sand-deep">
        <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-peacock via-terracotta to-brass animate-pulse" />
      </div>
      <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-muted">
        Loading your route…
      </p>
    </div>
  );
}
