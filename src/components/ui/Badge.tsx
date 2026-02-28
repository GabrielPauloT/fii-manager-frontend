import { clsx } from "clsx";

interface BadgeProps {
  variant?: "positive" | "negative" | "warning" | "info" | "neutral";
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = "neutral",
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        {
          "bg-positive/15 text-positive": variant === "positive",
          "bg-negative/15 text-negative": variant === "negative",
          "bg-warning/15 text-warning": variant === "warning",
          "bg-info/15 text-info": variant === "info",
          "bg-bg-elevated text-text-secondary": variant === "neutral",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
