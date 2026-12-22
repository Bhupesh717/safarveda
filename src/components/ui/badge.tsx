import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "sand" | "terracotta" | "peacock" | "dark" | "glass";
  className?: string;
}

export function Badge({
  children,
  variant = "sand",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em]",
        variant === "sand" && "bg-sand text-ink-soft border border-line",
        variant === "terracotta" && "bg-terracotta/10 text-terracotta-dark border border-terracotta/20",
        variant === "peacock" && "bg-peacock/10 text-peacock border border-peacock/20",
        variant === "dark" && "bg-ink text-ivory",
        variant === "glass" && "bg-ink/45 text-ivory backdrop-blur-md border border-white/20",
        className
      )}
    >
      {children}
    </span>
  );
}
