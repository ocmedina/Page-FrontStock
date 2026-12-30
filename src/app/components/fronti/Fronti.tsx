import { cn } from "../../lib/cn";

/**
 * Fronti, el personaje de Frontstock. Es el mismo modelo 3D de los videos.
 * Las animaciones son AVIF con fondo transparente que se repiten sin corte, con
 * un tamaño para compu y otro para celular; el WebP queda para navegadores viejos.
 * Quien pide menos movimiento en su equipo ve la pose quieta.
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

/** Hasta este ancho de pantalla se usa la versión para celular. */
export const CELULAR = "(max-width: 640px)";

/** Las versiones AVIF de una animación, para poner dentro de un <picture>. */
export function FuentesAvif({ anim }: { anim: FrontiAnim | "entra" }) {
  return (
    <>
      <source media={CELULAR} type="image/avif" srcSet={`/images/fronti/anim/${anim}-m.avif`} />
      <source type="image/avif" srcSet={`/images/fronti/anim/${anim}.avif`} />
    </>
  );
}

type AnimadoProps = {
  anim: FrontiAnim;
  className?: string;
  /** Carga sin esperar a que se acerque a la pantalla. */
  ya?: boolean;
};

export function FrontiAnimado({ anim, className, ya = false }: AnimadoProps) {
  const a = ANIMS[anim];
  return (
    <picture className={cn("pointer-events-none block select-none", className)}>
      <source media="(prefers-reduced-motion: reduce)" srcSet={`/images/fronti/${a.still}.webp`} />
      <FuentesAvif anim={anim} />
      {/* next/image no conserva la animación */}
      <img
        src={`/images/fronti/anim/${anim}.webp`}
        alt=""
        width={a.w}
        height={a.h}
        loading={ya ? "eager" : "lazy"}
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
