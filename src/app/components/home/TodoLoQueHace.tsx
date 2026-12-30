import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MODULOS } from "../features/modulos";
import { FrontiPose } from "../fronti/Fronti";

/** Índice completo de lo que trae el sistema; cada nombre lleva a su explicación. */
export default function TodoLoQueHace() {
  return (
    <section className="relative overflow-hidden bg-noche py-20 text-white md:py-28">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] md:text-6xl">
            Y todo esto también lo hace
          </h2>
          <FrontiPose pose="caja" className="hidden w-[190px] md:-mb-24 md:block" />
        </div>
        <ul className="relative mt-10 border-t border-white/20 bg-noche md:mt-14">
          {MODULOS.map((m) => (
            <li key={m.id} className="border-b border-white/20">
              <Link
                href={`/caracteristicas#${m.id}`}
                className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[18rem_1fr_auto] md:items-baseline"
              >
                <span className="text-xl font-extrabold tracking-[-0.02em] transition-colors group-hover:text-celeste">{m.titulo}</span>
                <span className="font-medium leading-relaxed text-white/80">{m.resumen}</span>
                <ArrowRight className="hidden h-5 w-5 self-center text-celeste transition-transform group-hover:translate-x-1 md:block" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
