import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "wide" | "narrow";
}

export function Container({
  className,
  size = "default",
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        size === "default" && "max-w-[1280px]",
        size === "wide" && "max-w-[1440px]",
        size === "narrow" && "max-w-[920px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
