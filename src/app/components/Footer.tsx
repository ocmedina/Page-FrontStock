import Link from "next/link";
import Image from "next/image";
import { APP_URL } from "../lib/site";

/** Pie en el azul noche de las publicidades. Términos y privacidad viven en la app. */

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Producto",
    links: [
      { label: "Características", href: "/caracteristicas" },
      { label: "Precios", href: "/precios" },
      { label: "Iniciar sesión", href: `${APP_URL}/login` },
      { label: "Crear cuenta", href: `${APP_URL}/register` },
    ],
  },
  {
    title: "Soporte",
    links: [
      { label: "Centro de ayuda", href: "/ayuda" },
      { label: "Documentación", href: "/documentacion" },
      { label: "Contacto", href: "/contacto" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Términos y condiciones", href: `${APP_URL}/terminos` },
      { label: "Política de privacidad", href: `${APP_URL}/privacidad` },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-noche text-white/75">
      <div className="container mx-auto px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Frontstock, inicio">
              <Image src="/images/brand/frontstock-icon.png" alt="" width={512} height={552} className="h-9 w-auto" />
              <Image
                src="/images/brand/frontstock-wordmark-light.png"
                alt="Frontstock"
                width={900}
                height={135}
                className="h-[22px] w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Sistema de gestión comercial para almacenes, distribuidoras y comercios de Argentina.
            </p>
            <a
              href="https://www.instagram.com/frontstock.ar/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm font-medium text-white hover:text-white"
            >
              Instagram ↗
            </a>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">{col.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} className="transition-colors hover:text-white">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Frontstock. Todos los derechos reservados.</p>
          <div className="flex items-center gap-3 text-white/70">
            <span>Un producto de</span>
            <Image
              src="/images/brand/frontio-logo-light.png"
              alt="Frontio Software & Systems"
              width={538}
              height={183}
              className="h-8 w-auto opacity-90"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
