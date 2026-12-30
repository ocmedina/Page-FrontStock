"use client";

import { ArrowRight, Check } from "lucide-react";
import { useModal } from "../../context/ModalContext";
import { cn } from "../../lib/cn";
import { REGISTER_URL } from "../../lib/site";
import { PLANS, formatArs } from "./plans";

const LIMIT_LABELS = [
  ["users", "Usuarios"],
  ["products", "Productos"],
  ["history", "Historial"],
  ["registers", "Cajas"],
] as const;

export default function PricingCards() {
  const { openDemoModal } = useModal();

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {PLANS.map((plan) => {
        const dark = plan.recommended;
        return (
          <div
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-3xl p-6",
              dark
                ? "bg-noche text-white shadow-[0_30px_80px_-25px_rgba(0,16,77,0.7)]"
                : "bg-white text-noche shadow-[0_20px_50px_-30px_rgba(0,16,77,0.45)]"
            )}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold tracking-[-0.02em]">{plan.name}</h3>
              {dark && (
                <span className="absolute -top-3 left-6 rounded-md bg-amarillo px-2.5 py-1 text-xs font-bold text-noche">Recomendado</span>
              )}
            </div>
            <p className={cn("mt-1 text-sm", dark ? "text-white/75" : "text-noche/75")}>{plan.description}</p>

            <p className="mt-6 flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold tracking-[-0.03em]">{formatArs(plan.price)}</span>
              <span className={cn("text-sm", dark ? "text-white/75" : "text-noche/75")}>
                {plan.price === 0 ? "para siempre" : "por mes"}
              </span>
            </p>

            {/* Límites como en la ficha del plan dentro del sistema */}
            <dl
              className={cn(
                "mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl text-sm",
                dark ? "bg-white/20" : "bg-white"
              )}
            >
              {LIMIT_LABELS.map(([key, label]) => (
                <div key={key} className={cn("px-3 py-2.5", dark ? "bg-noche" : "bg-claro")}>
                  <dt className={cn("text-[11px]", dark ? "text-white/75" : "text-noche/75")}>{label}</dt>
                  <dd className="mt-0.5 font-bold">{plan.limits[key]}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 flex-1 space-y-2.5 text-sm">
              {plan.highlights.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <Check className={cn("mt-0.5 h-4 w-4 shrink-0", dark ? "text-celeste" : "text-azul")} strokeWidth={2.5} />
                  <span className={dark ? "font-medium" : "font-medium text-noche"}>{h}</span>
                </li>
              ))}
            </ul>

            {plan.price === 0 ? (
              <a
                href={REGISTER_URL}
                className="mt-8 flex h-11 items-center justify-center rounded-full text-[15px] font-bold text-azul ring-2 ring-inset ring-azul/30 transition-colors hover:ring-azul"
              >
                Crear cuenta gratis
              </a>
            ) : (
              <button
                type="button"
                onClick={openDemoModal}
                className={cn(
                  "mt-8 flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full text-[15px] font-bold transition-colors",
                  dark ? "bg-white text-azul hover:bg-claro" : "bg-azul text-white hover:bg-azul-hondo"
                )}
              >
                Solicitar demo <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
