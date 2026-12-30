"use client";

import { useModal } from "../../context/ModalContext";
import { REGISTER_URL, WHATSAPP_URL } from "../../lib/site";
import Nube from "../fronti/Nube";
import { FrontiAnimado } from "../fronti/Fronti";
import { Boton, BotonLink } from "../ui/Boton";

/** Final de todas las páginas: la última escena del video de Fronti. */
export default function Cierre() {
  const { openDemoModal } = useModal();

  return (
    <section className="relative isolate overflow-hidden bg-azul text-white">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-white/[0.06]" />
        <div className="absolute left-[40%] top-1/3 h-52 w-52 rounded-full bg-white/[0.06]" />
        <div className="absolute -left-[15%] bottom-0 h-40 w-[130%] rounded-t-[50%] bg-azul-hondo" />
      </div>
      <div className="container mx-auto grid items-end gap-8 px-6 pt-20 lg:grid-cols-[1.25fr_1fr] lg:pt-24">
        <div className="self-center lg:pb-28">
          <h2 className="text-[clamp(3rem,8.5vw,7rem)] font-extrabold leading-[0.94] tracking-[-0.05em]">
            Probalo 7&nbsp;días gratis
          </h2>
          <p className="mt-5 text-lg font-medium text-white/90 md:text-xl">
            Con todas las funciones y sin tarjeta. Cuando termina la prueba, no perdés ningún dato.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotonLink href={REGISTER_URL} tono="blanco">
              Crear mi cuenta
            </BotonLink>
            <Boton onClick={openDemoModal} tono="borde">
              Pedir una demo
            </Boton>
            <BotonLink href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" tono="borde">
              Escribir por WhatsApp
            </BotonLink>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[480px] pb-3">
          <Nube texto="¡Probame! *Te espero.*" className="mx-auto -mb-6 w-fit text-center sm:text-xl" />
          <FrontiAnimado anim="festeja" />
        </div>
      </div>
    </section>
  );
}
