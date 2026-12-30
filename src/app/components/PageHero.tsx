import type { ReactNode } from "react";
import Nube from "./fronti/Nube";
import { FrontiAnimado, FrontiPose as Pose, type FrontiAnim, type FrontiPose } from "./fronti/Fronti";

/** Encabezado de las páginas internas: Fronti recibe con su nube sobre el azul de las publicidades. */
export default function PageHero({
  title,
  lead,
  nube,
  anim,
  pose,
  className = "",
}: {
  title: ReactNode;
  lead?: ReactNode;
  nube: string;
  anim?: FrontiAnim;
  pose?: FrontiPose;
  className?: string;
}) {
  return (
    <section className={`relative isolate overflow-hidden bg-azul pt-24 text-white md:pt-28 ${className}`}>
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-white/[0.06]" />
        <div className="absolute left-[46%] top-8 h-44 w-44 rounded-full bg-white/[0.06]" />
        <div className="absolute -left-[15%] bottom-0 h-24 w-[130%] rounded-t-[50%] bg-azul-hondo" />
      </div>
      <div className="container mx-auto grid items-end gap-8 px-6 md:grid-cols-[1.4fr_1fr]">
        <div className="self-center py-6 md:pb-24 md:pt-10">
          <h1 className="text-balance text-[clamp(2.5rem,5.6vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">{title}</h1>
          {lead && <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-white/90 md:text-xl">{lead}</p>}
        </div>
        <div className="mx-auto w-full max-w-[380px] pb-2">
          <Nube texto={nube} className="mx-auto mb-2 max-w-[17rem] text-center" />
          {anim && <FrontiAnimado anim={anim} className="mx-auto w-[82%] md:w-full" />}
          {pose && <Pose pose={pose} className="mx-auto w-[46%] md:w-[58%]" />}
        </div>
      </div>
    </section>
  );
}
