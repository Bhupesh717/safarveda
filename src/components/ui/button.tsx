import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "light";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-terracotta text-ivory hover:bg-terracotta-dark border border-transparent shadow-sm shadow-terracotta/15",
  secondary:
    "bg-peacock text-ivory hover:bg-peacock-dark border border-transparent shadow-sm",
  outline:
    "bg-transparent text-ink border border-ink/20 hover:border-ink hover:bg-ink/5",
  ghost: "bg-transparent text-ink hover:bg-sand/80 border border-transparent",
  light:
    "bg-ivory text-ink hover:bg-sand border border-transparent shadow-sm",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-wide",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-sm font-medium",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 active:scale-[0.98] whitespace-nowrap cursor-pointer disabled:opacity-55 disabled:pointer-events-none",
    variantStyles[variant],
    sizeStyles[size],
    className
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    />
  );
}

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  target?: string;
  rel?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  target,
  rel,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className={buttonClasses(variant, size, className)}
    >
      {children}
    </Link>
  );
}
