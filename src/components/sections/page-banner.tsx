import Image from "next/image";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  imagePosition?: string;
  className?: string;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
  aside,
  imagePosition = "object-center",
  className,
}: PageBannerProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-ink text-ivory pt-32 pb-12 sm:pt-36 sm:pb-14 min-h-[260px] sm:min-h-[310px] flex items-end border-b border-ink/20",
        className
      )}
    >
      {/* Full-width compact panoramic background image */}
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className={cn("object-cover", imagePosition)}
      />

      {/* Rich layered editorial scrim for effortless readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/66 to-ink/38" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/78 via-transparent to-ink/42" />

      {/* Subtle brass bottom accent hairline */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-brass/60 via-brass/25 to-transparent" />

      <Container size="wide" className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-brass">
              <span className="h-px w-7 bg-brass/75" />
              {eyebrow}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-ivory leading-[1.04]">
              {title}
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-ivory/82 leading-relaxed max-w-2xl">
              {description}
            </p>
            {children && <div className="mt-6">{children}</div>}
          </div>

          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
