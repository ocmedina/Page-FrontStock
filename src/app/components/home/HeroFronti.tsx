"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { preload } from "react-dom";
import { Play } from "lucide-react";
import { REGISTER_URL } from "../../lib/site";
import Nube from "../fronti/Nube";
import { CELULAR, FrontiAnimado, FuentesAvif } from "../fronti/Fronti";
import { BotonLink } from "../ui/Boton";

const ENTRADA_MS = 3000;

/** Papelitos de la publicidad "Un día en tu negocio, sin papelitos". */
const PAPELITOS = [
  { texto: "Fiado: Don Luis $3.500", color: "#ffe58a", giro: "-7deg", dx: "150px", dy: "120px", pos: "left-[-2%] top-[15%] w-32 sm:w-40" },
  { texto: "¿Cuánto quedó en la caja?", color: "#ffffff", giro: "6deg", dx: "-150px", dy: "120px", pos: "right-[-2%] top-[17%] w-32 sm:w-40" },
  { texto: "Pedido Kiosco 17 hs", color: "#ffffff", giro: "5deg", dx: "150px", dy: "-60px", pos: "bottom-[6%] left-[1%] w-28 sm:w-36" },
  { texto: "Pasar precio a Marta!!", color: "#ffc9d6", giro: "-5deg", dx: "-150px", dy: "-60px", pos: "bottom-[9%] right-0 w-28 sm:w-36" },
];

/** La caja cae, se abre y sale Fronti; después queda saludando. */
function Entrada({ alCargar }: { alCargar: () => void }) {
  const ref = useRef<HTMLImageElement>(null);
  const [saluda, setSaluda] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    let timer = 0;
    const arrancar = () => {
      alCargar();
      // el saludo se baja mientras corre la entrada, así el cambio no se nota
      const m = window.matchMedia(CELULAR).matches ? "-m" : "";
      preload(`/images/fronti/anim/hola${m}.avif`, { as: "image", type: "image/avif" });
      timer = window.setTimeout(() => setSaluda(true), ENTRADA_MS);
    };
    if (img.complete) arrancar();
    else {
      img.addEventListener("load", arrancar, { once: true });
      img.addEventListener("error", alCargar, { once: true });
    }
    return () => {
      img.removeEventListener("load", arrancar);
      img.removeEventListener("error", alCargar);
      window.clearTimeout(timer);
    };
  }, [alCargar]);

  return (
    <>
      <picture className="pointer-events-none absolute inset-x-0 bottom-0 motion-reduce:hidden">
        <FuentesAvif anim="entra" />
        <img
          ref={ref}
          src="/images/fronti/anim/entra.webp"
          alt=""
          width={720}
          height={1320}
          fetchPriority="high"
          className={`w-full max-w-none ${saluda ? "invisible [transition:visibility_0s_250ms]" : ""}`}
        />
      </picture>
      {saluda && <FrontiAnimado ya anim="hola" className="absolute inset-x-0 bottom-0 motion-reduce:hidden" />}
      <FrontiAnimado anim="hola" className="absolute inset-x-[12%] bottom-[6%] hidden motion-reduce:block" />
    </>
  );
}

export default function HeroFronti() {
  // la nube y los papelitos esperan a que Fronti termine de cargar (6 s como mucho)
  const [lista, setLista] = useState(false);
  const alCargar = useCallback(() => setLista(true), []);
  useEffect(() => {
    const t = window.setTimeout(alCargar, 6000);
    return () => window.clearTimeout(t);
  }, [alCargar]);

  return (
    <section className="relative isolate overflow-hidden bg-azul text-white">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-white/[0.06]" />
        <div className="absolute left-[38%] top-10 h-40 w-40 rounded-full bg-white/[0.06]" />
        <div className="absolute -right-20 top-16 h-96 w-96 rounded-full bg-white/[0.06]" />
        <div className="absolute -bottom-[46vw] left-1/2 h-[60vw] w-[150vw] -translate-x-1/2 rounded-[50%] bg-azul-hondo max-lg:-bottom-[50vw]" />
      </div>

      <div className="container mx-auto grid items-end gap-x-8 px-6 pt-28 lg:min-h-[max(680px,min(100svh,860px))] lg:grid-cols-[1.08fr_1fr] lg:pt-24">
        <div className="self-center pb-4 lg:pb-28">
          <h1 className="text-balance text-[clamp(2.75rem,6.2vw,5.6rem)] font-extrabold leading-[0.96] tracking-[-0.045em]">
            Tu negocio, sin papelitos.
          </h1>
          <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-white/90 md:text-xl">
            Frontstock junta tus ventas, stock, clientes, pedidos y facturas en un solo sistema. Lo usás desde la compu o
            el celular.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BotonLink href={REGISTER_URL} tono="blanco">
              Probalo 7 días gratis
            </BotonLink>
            <BotonLink href="#videos" tono="borde">
              <Play className="h-4 w-4 fill-current" /> Ver los videos
            </BotonLink>
          </div>
          <p className="mt-4 text-sm font-medium text-white/85">Con todas las funciones y sin tarjeta.</p>
        </div>

        <div className="relative mx-auto w-full max-w-[600px]" role="img" aria-label="Fronti, el personaje de Frontstock, sale de su caja y saluda">
          <div className="relative aspect-[720/800]">
            {PAPELITOS.map((p) => (
              <p
                key={p.texto}
                className={`papelito absolute px-3 py-4 font-mano text-xl font-bold leading-[1.05] text-noche shadow-[0_12px_26px_-10px_rgba(0,16,77,0.55)] sm:text-[1.65rem] ${p.pos} ${lista ? "" : "motion-safe:[animation-play-state:paused]"}`}
                style={{ background: p.color, "--giro": p.giro, "--dx": p.dx, "--dy": p.dy } as CSSProperties}
              >
                {p.texto}
              </p>
            ))}
            <Entrada alCargar={alCargar} />
            <div
              className={`absolute inset-x-0 top-0 flex justify-center transition-opacity duration-300 ${
                lista ? "motion-safe:delay-[2000ms]" : "motion-safe:opacity-0"
              }`}
            >
              <Nube texto="¡Hola! Soy *Fronti* y trabajo en Frontstock." demora={lista ? 2100 : 0} className="max-w-[17rem] text-center sm:text-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
