"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "../../lib/cn";
import { FrontiPose } from "../fronti/Fronti";

/** Comprobantes reales que genera el sistema, con un comercio inventado y sin validez fiscal. */
const DOCS = [
  { id: "presupuesto", nombre: "Presupuesto", texto: "Con bonificación por producto y fecha de vencimiento. Si te lo aceptan, lo pasás a venta con un botón." },
  { id: "factura", nombre: "Factura electrónica", texto: "A, B o C, autorizada por ARCA, con CAE y código QR. También las notas de crédito." },
  { id: "remito", nombre: "Remito", texto: "Numerado por sucursal, con productos y cantidades, sin precios y con lugar para la firma." },
  { id: "recibo", nombre: "Recibo", texto: "Con el importe en letras, cuánto debía el cliente y cuánto le queda." },
];

export default function Comprobantes() {
  const [activo, setActivo] = useState(1);

  return (
    <section className="relative overflow-hidden bg-claro bg-[linear-gradient(to_right,rgba(0,85,255,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,85,255,0.09)_1px,transparent_1px)] bg-[size:64px_64px] text-noche">
      <div className="container mx-auto grid gap-12 px-6 pt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pt-28">
        <div className="lg:pb-28">
          <h2 className="text-[clamp(1.95rem,8vw,3.1rem)] font-extrabold leading-[1.04] tracking-[-0.04em]">
            Presupuesto, factura y remito{" "}
            <span className="mt-2 inline-block -rotate-1 whitespace-nowrap text-[0.9em] rounded-lg bg-amarillo px-3 py-1">en PDF, con tu logo</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg font-medium leading-relaxed text-noche/85">
            Los datos los cargás una sola vez. Imprimís en hoja A4 o en ticket de 80 mm.
          </p>
          <div className="mt-8 max-w-lg space-y-2">
            {DOCS.map((d, i) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={i === activo}
                onClick={() => setActivo(i)}
                className={cn(
                  "block w-full cursor-pointer rounded-2xl px-5 py-4 text-left transition-colors focus-visible:outline-3 focus-visible:outline-azul",
                  i === activo ? "bg-azul text-white" : "bg-white hover:bg-white/60"
                )}
              >
                <span className="text-lg font-extrabold tracking-[-0.02em]">{d.nombre}</span>
                {i === activo && <span className="mt-1 block text-[15px] font-medium leading-relaxed text-white/95">{d.texto}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="relative h-[480px] sm:h-[640px] lg:h-auto lg:min-h-[640px]">
          {DOCS.map((d, i) => {
            const lugar = (i - activo + DOCS.length) % DOCS.length;
            return (
              <Image
                key={d.id}
                src={`/images/sistema/${d.id}.webp`}
                width={1000}
                height={1414}
                alt={lugar === 0 ? `${d.nombre} de ejemplo hecho con Frontstock` : ""}
                sizes="(min-width:1024px) 520px, 80vw"
                className="absolute left-[4%] top-0 w-[84%] max-w-[540px] origin-bottom rounded-md bg-white shadow-[0_30px_60px_-24px_rgba(0,16,77,0.5)] transition-transform duration-500 ease-out lg:left-[8%]"
                style={{
                  zIndex: DOCS.length - lugar,
                  transform: ["rotate(-1.5deg)", "translateX(5%) rotate(4deg)", "translateX(-5%) rotate(-6deg)", "translateX(8%) rotate(8deg)"][lugar],
                }}
              />
            );
          })}
          <FrontiPose pose="ticket" className="absolute -bottom-6 right-0 z-10 w-[38%] max-w-[240px]" />
        </div>
      </div>
    </section>
  );
}
