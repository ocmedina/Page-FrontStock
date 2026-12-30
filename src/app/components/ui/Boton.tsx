import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

/** Botón redondeado de las publicidades ("Probalo 7 días gratis"). */
const TONOS = {
  blanco: "bg-white text-azul hover:bg-claro",
  azul: "bg-azul text-white hover:bg-azul-hondo",
  borde: "text-white ring-2 ring-inset ring-white/60 hover:bg-white/10 hover:ring-white",
  bordeAzul: "text-azul ring-2 ring-inset ring-azul/30 hover:ring-azul",
};
const base =
  "inline-flex h-13 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 text-base font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-celeste";

export function BotonLink({ tono = "azul", className, ...props }: ComponentProps<"a"> & { tono?: keyof typeof TONOS }) {
  return <a className={cn(base, TONOS[tono], className)} {...props} />;
}

export function Boton({ tono = "azul", className, ...props }: ComponentProps<"button"> & { tono?: keyof typeof TONOS }) {
  return <button type="button" className={cn(base, TONOS[tono], className)} {...props} />;
}
