"use client";

import { ArrowUpRight } from "lucide-react";
import { useModal } from "../../context/ModalContext";

/** Datos de contacto como lista simple, junto al formulario. */
const CHANNELS = [
  { label: "WhatsApp", value: "+54 9 2604-407734", href: "https://wa.me/5492604407734", note: "Lun a vie, de 9 a 18 h" },
  { label: "Email", value: "frontio.web@gmail.com", href: "mailto:frontio.web@gmail.com" },
  { label: "Instagram", value: "@frontstock.ar", href: "https://www.instagram.com/frontstock.ar/" },
  { label: "Ubicación", value: "Mendoza, Argentina" },
];

export default function ContactInfo() {
  const { openDemoModal } = useModal();

  return (
    <div>
      <dl className="divide-y divide-noche/15 border-y border-noche/15">
        {CHANNELS.map((c) => (
          <div key={c.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 py-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
            <dt className="pt-0.5 text-sm font-semibold text-noche/75">{c.label}</dt>
            <dd>
              {c.href ? (
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-center gap-1 text-base font-bold hover:text-azul sm:text-lg"
                >
                  {c.value}
                  <ArrowUpRight className="h-4 w-4 text-azul transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : (
                <span className="text-base font-bold sm:text-lg">{c.value}</span>
              )}
              {c.note && <p className="mt-0.5 text-sm font-semibold text-noche/75">{c.note}</p>}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 rounded-3xl bg-noche p-6 text-white">
        <p className="text-xl font-extrabold tracking-[-0.02em]">¿Preferís verlo funcionando?</p>
        <p className="mt-1 text-sm font-medium leading-relaxed text-white/80">
          Te mostramos el sistema con los productos y la forma de trabajar de tu negocio.
        </p>
        <button
          type="button"
          onClick={openDemoModal}
          className="mt-4 h-11 cursor-pointer rounded-full bg-white px-5 text-[15px] font-bold text-azul transition-colors hover:bg-claro"
        >
          Solicitar demo
        </button>
      </div>
    </div>
  );
}
