import { clsx } from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-accent text-white hover:bg-accent-hover": variant === "primary",
          "bg-bg-elevated text-text-secondary hover:text-text-primary hover:bg-bg-hover border border-border-default":
            variant === "secondary",
          "text-text-secondary hover:text-text-primary hover:bg-bg-elevated":
            variant === "ghost",
          "bg-negative/15 text-negative hover:bg-negative/25":
            variant === "danger",
        },
        {
          "px-3 py-1.5 text-xs": size === "sm",
          "px-4 py-2 text-sm": size === "md",
          "px-6 py-3 text-base": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
