import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

/** Badge con los mismos estados que el sistema (.badge-success, .badge-info, …). */
export type BadgeVariant = "brand" | "success" | "warning" | "danger" | "info" | "neutral";

const variants: Record<BadgeVariant, string> = {
  brand: "bg-primary-soft text-primary border-primary/20",
  success: "bg-emerald-50 text-emerald-600 border-emerald-200/60",
  warning: "bg-amber-50 text-amber-600 border-amber-200/60",
  danger: "bg-red-50 text-red-600 border-red-200/60",
  info: "bg-blue-50 text-blue-600 border-blue-200/60",
  neutral: "bg-muted text-muted-foreground border-border",
};

export function Badge({
  variant = "brand",
  className,
  ...props
}: ComponentProps<"span"> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium [&>svg]:size-3.5",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
