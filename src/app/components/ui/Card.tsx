import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

/** Tarjeta equivalente a .card / .card-elevated del sistema. */
export function Card({
  elevated = false,
  interactive = false,
  className,
  ...props
}: ComponentProps<"div"> & { elevated?: boolean; interactive?: boolean }) {
  return (
    <div
      className={cn(
        "bg-card text-card-foreground border border-border rounded-xl",
        elevated ? "shadow-md" : "shadow-sm",
        interactive &&
          "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30",
        className
      )}
      {...props}
    />
  );
}
