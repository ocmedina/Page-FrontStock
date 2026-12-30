import { cn } from "../../lib/cn";

/**
 * Fronti, el personaje de Frontstock. Es el mismo modelo 3D de los videos.
 * Las animaciones son WebP con fondo transparente que se repiten sin corte;
 * quien pide menos movimiento en su equipo ve la pose quieta.
 */
const ANIMS = {
  hola: { w: 720, h: 690, still: "hola" },
  der: { w: 720, h: 690, still: "senala" },
  izq: { w: 720, h: 690, still: "piensa" },
  mate: { w: 720, h: 690, still: "mate" },
  festeja: { w: 720, h: 790, still: "festeja" },
} as const;

const POSES = {
  caja: [640, 941],
  compu: [640, 943],
  corazon: [640, 943],
  festeja: [640, 625],
  hola: [640, 767],
  lupa: [640, 943],
  mate: [640, 943],
  piensa: [640, 943],
  pulgar: [640, 943],
  senala: [640, 687],
  ticket: [640, 949],
} as const;

export type FrontiAnim = keyof typeof ANIMS;
export type FrontiPose = keyof typeof POSES;

export function FrontiAnimado({ anim, className }: { anim: FrontiAnim; className?: string }) {
  const a = ANIMS[anim];
  return (
    <picture className={cn("pointer-events-none block select-none", className)}>
      <source media="(prefers-reduced-motion: reduce)" srcSet={`/images/fronti/${a.still}.webp`} />
      {/* next/image no conserva la animación */}
      { }
      <img
        src={`/images/fronti/anim/${anim}.webp`}
        alt=""
        width={a.w}
        height={a.h}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="h-full w-full object-contain object-bottom"
      />
    </picture>
  );
}

export function FrontiPose({ pose, className }: { pose: FrontiPose; className?: string }) {
  const [w, h] = POSES[pose];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/fronti/${pose}.webp`}
      alt=""
      width={w}
      height={h}
      loading="lazy"
      draggable={false}
      className={cn("pointer-events-none h-auto select-none", className)}
    />
  );
}
