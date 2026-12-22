import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em]",
            tone === "dark" ? "text-terracotta" : "text-brass",
            align === "center" && "justify-center"
          )}
        >
          <span
            className={cn(
              "h-px w-7",
              tone === "dark" ? "bg-terracotta/60" : "bg-brass/70"
            )}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.08]",
          tone === "dark" ? "text-ink" : "text-ivory"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base sm:text-[1.05rem] leading-relaxed",
            tone === "dark" ? "text-muted" : "text-ivory/78"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
