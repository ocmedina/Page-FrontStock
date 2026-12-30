import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

/** Tecla de atajo, como las que muestra la barra de estado del punto de venta. */
export function Kbd({
  dark = false,
  className,
  ...props
}: ComponentProps<"kbd"> & { dark?: boolean }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-[5px] border px-1 font-mono text-[10px] font-semibold leading-none",
        dark
          ? "border-white/20 bg-white/10 text-white shadow-[0_1px_0_0_rgba(255,255,255,0.15)]"
          : "border-slate-300 bg-white text-slate-600 shadow-[0_1px_0_0_rgb(203,213,225)]",
        className
      )}
      {...props}
    />
  );
}
