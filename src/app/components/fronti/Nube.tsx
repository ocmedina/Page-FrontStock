"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "../../lib/cn";

/**
 * Nube de texto de Fronti. Lo que va entre *asteriscos* sale en azul.
 * Sin JavaScript se lee completa; con JavaScript las palabras se encienden al verla.
 */
export default function Nube({
  texto,
  punta = "abajo",
  demora = 0,
  className,
}: {
  texto: string;
  punta?: "abajo" | "izquierda" | "derecha";
  demora?: number;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [estado, setEstado] = useState<"quieta" | "espera" | "habla">("quieta");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          timer = window.setTimeout(() => setEstado("habla"), demora + 60);
        } else {
          setEstado("espera");
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [demora]);

  const palabras = texto
    .split("*")
    .flatMap((tramo, i) => tramo.split(/\s+/).filter(Boolean).map((t) => ({ t, azul: i % 2 === 1 })));

  return (
    <p
      ref={ref}
      data-estado={estado}
      className={cn(
        "nube relative rounded-2xl bg-white px-5 py-3.5 text-[17px] font-bold leading-snug text-noche shadow-[0_14px_34px_-12px_rgba(0,16,77,0.35)]",
        className
      )}
    >
      {palabras.map((p, i) => (
        <span key={i} className={cn("nube-palabra", p.azul && "text-azul")} style={{ "--i": i } as CSSProperties}>
          {p.t}{" "}
        </span>
      ))}
      <span
        aria-hidden
        className={cn(
          "absolute h-4 w-4 rotate-45 rounded-[3px] bg-white",
          punta === "abajo" && "-bottom-1.5 left-1/2 -ml-2",
          punta === "izquierda" && "-left-1.5 top-1/2 -mt-2",
          punta === "derecha" && "-right-1.5 top-1/2 -mt-2"
        )}
      />
    </p>
  );
}
