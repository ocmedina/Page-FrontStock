"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { cn } from "../../lib/cn";

const VIDEOS = [
  { id: "fronti", titulo: "Fronti te lo muestra", texto: "Proveedores, clientes y pedidos, en 35 segundos." },
  { id: "un-dia", titulo: "Un día sin papelitos", texto: "De abrir la caja a cerrar el día." },
  { id: "comprobantes", titulo: "Los comprobantes", texto: "Presupuesto, factura, remito y recibo." },
  { id: "reportes", titulo: "Los reportes", texto: "Lo que tus ventas dicen de tu negocio." },
];

export default function Videos() {
  const [vistos, setVistos] = useState<string[]>([]);
  const refs = useRef<Record<string, HTMLVideoElement | null>>({});

  // Uno por vez: al arrancar uno se pausan los demás
  const pausarOtros = (id: string) =>
    Object.entries(refs.current).forEach(([k, v]) => {
      if (k !== id) v?.pause();
    });

  return (
    <section id="videos" className="scroll-mt-16 bg-white py-20 text-noche md:py-28">
      <div className="container mx-auto px-6">
        <h2 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] md:text-6xl">
          Miralo funcionando
        </h2>
        <p className="mt-4 max-w-xl text-lg font-medium text-noche/85">Pantallas reales del sistema, con datos de ejemplo.</p>
        <ul className="-mx-6 mt-10 flex snap-x scroll-px-6 gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:thin] lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {VIDEOS.map((v, i) => (
            <li key={v.id} className={cn("w-[250px] shrink-0 snap-start lg:w-auto", i % 2 === 1 && "lg:mt-12")}>
              <div className="relative aspect-[9/16] overflow-hidden rounded-3xl bg-noche shadow-[0_30px_60px_-28px_rgba(0,16,77,0.6)]">
                {vistos.includes(v.id) ? (
                  <video
                    ref={(el) => {
                      refs.current[v.id] = el;
                    }}
                    src={`/videos/${v.id}.mp4`}
                    poster={`/images/videos/${v.id}.webp`}
                    controls
                    autoPlay
                    playsInline
                    onPlay={() => pausarOtros(v.id)}
                    className="h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setVistos((l) => [...l, v.id])}
                    aria-label={`Ver el video: ${v.titulo}`}
                    className="group absolute inset-0 cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-celeste"
                  >
                    <Image src={`/images/videos/${v.id}.webp`} alt="" fill sizes="(min-width:1024px) 300px, 250px" className="object-cover" />
                    <span className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-azul shadow-lg transition-transform group-hover:scale-110">
                      <Play className="ml-1 h-6 w-6 fill-current" />
                    </span>
                  </button>
                )}
              </div>
              <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em]">{v.titulo}</h3>
              <p className="mt-1 text-[15px] font-medium text-noche/80">{v.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
