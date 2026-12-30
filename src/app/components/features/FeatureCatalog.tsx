"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "../../lib/cn";
import Nube from "../fronti/Nube";
import { FrontiPose } from "../fronti/Fronti";
import { MODULOS, type Modulo } from "./modulos";

const FONDOS = ["#dbe6ff", "#c8f0ff", "#e3daff", "#fff0b3", "#c9f3dc", "#ffdfb0"];

function Pantalla({ m, fondo }: { m: Modulo; fondo: string }) {
  const alta = m.capturas?.every((c) => c.h > c.w);
  return (
    <div
      className={cn(
        "relative mt-8 grid grid-cols-1 items-end gap-6 overflow-hidden rounded-3xl px-5 pt-8 sm:px-8",
        m.capturas && "sm:grid-cols-[minmax(0,1fr)_200px]"
      )}
      style={{ background: fondo }}
    >
      {m.capturas && (
        <div className={cn("flex gap-4", alta && "h-[380px] items-start justify-center sm:h-[460px]")}>
          {m.capturas.map((c) => (
            <Image
              key={c.src}
              src={`/images/sistema/${c.src}.webp`}
              width={c.w}
              height={c.h}
              alt={c.alt}
              sizes="(min-width:1024px) 640px, 90vw"
              className={cn(
                "h-auto bg-white shadow-[0_24px_50px_-22px_rgba(0,16,77,0.5)]",
                alta ? "min-w-0 max-w-[340px] flex-1 rounded-t-2xl" : "mb-8 w-full rounded-2xl"
              )}
            />
          ))}
        </div>
      )}
      <div className={cn("flex items-end gap-4", m.capturas ? "sm:flex-col sm:items-center sm:gap-3" : "justify-center gap-6")}>
        <Nube
          texto={m.nube}
          punta="abajo"
          className={cn("max-w-[15rem] self-center text-[15px]", m.capturas ? "max-sm:order-2 max-sm:[&>span:last-child]:hidden" : "order-2 [&>span:last-child]:hidden")}
        />
        <FrontiPose pose={m.pose} className={cn("-mb-3 shrink-0", m.pose === "hola" || m.pose === "festeja" || m.pose === "senala" ? "w-[165px]" : "w-[125px] sm:w-[140px]")} />
      </div>
    </div>
  );
}

export default function FeatureCatalog() {
  const [activo, setActivo] = useState(MODULOS[0].id);

  // Marca en el índice la sección que se está leyendo
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActivo(e.target.id)), {
      rootMargin: "-30% 0px -65% 0px",
    });
    MODULOS.forEach((m) => {
      const el = document.getElementById(m.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-white py-16 text-noche md:py-24">
      <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <nav className="sticky top-28 rounded-3xl bg-noche p-3" aria-label="Funciones">
            {MODULOS.map((m) => (
              <a
                key={m.id}
                href={`#${m.id}`}
                aria-current={activo === m.id ? "true" : undefined}
                className={cn(
                  "block rounded-2xl px-4 py-2 text-[15px] font-bold leading-snug transition-colors",
                  activo === m.id ? "bg-celeste text-noche" : "text-white/80 hover:text-white"
                )}
              >
                {m.titulo}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 space-y-20 md:space-y-28">
          {MODULOS.map((m, i) => (
            <article key={m.id} id={m.id} className="scroll-mt-28">
              <h2 className="text-balance text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] md:text-5xl">{m.titulo}</h2>
              <p className="mt-3 max-w-2xl text-lg font-medium leading-relaxed text-noche/85">{m.resumen}</p>
              {m.plan && <p className="mt-3 inline-block rounded-md bg-amarillo px-2.5 py-1 text-sm font-bold">{m.plan}</p>}
              <Pantalla m={m} fondo={FONDOS[i % FONDOS.length]} />
              <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {m.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] font-semibold leading-snug">
                    <span className="mt-[0.45em] h-2 w-2 shrink-0 rounded-[2px] bg-azul" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
