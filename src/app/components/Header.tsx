"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LOGIN_URL, REGISTER_URL } from "../lib/site";
import { BotonLink } from "./ui/Boton";
import { cn } from "../lib/cn";

const NAV_ITEMS = [
  { label: "Inicio", href: "/" },
  { label: "Características", href: "/caracteristicas" },
  { label: "Precios", href: "/precios" },
  { label: "Contacto", href: "/contacto" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        "bg-white",
        isScrolled || isMobileMenuOpen
          ? "shadow-[0_10px_30px_-16px_rgba(0,16,77,0.45)]"
          : ""
      )}
    >
      <nav className="container mx-auto flex h-16 items-center justify-between px-6 md:h-[72px]">
        <Link href="/" className="flex items-center" aria-label="Frontstock, inicio">
          <Image src="/images/brand/frontstock-horizontal.png" alt="Frontstock" width={1167} height={240} className="h-9 w-auto" priority />
        </Link>

        {/* Navegación de escritorio */}
        <div className="hidden h-full items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative flex h-full items-center text-[15px] font-bold transition-colors",
                isActive(item.href)
                  ? "text-azul after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-azul"
                  : "text-noche hover:text-azul"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <a href={LOGIN_URL} className="text-[15px] font-bold text-noche transition-colors hover:text-azul max-lg:hidden">
            Iniciar sesión
          </a>
          <BotonLink href={REGISTER_URL} className="h-11 px-5 text-[15px]">
            Probalo gratis
          </BotonLink>
        </div>

        {/* Botón del menú móvil */}
        <button
          type="button"
          className="-mr-2 rounded-lg p-2 text-noche transition-colors hover:bg-claro md:hidden"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Menú móvil */}
      {isMobileMenuOpen && (
        <div className="animate-fade-in border-t border-claro bg-white px-6 pb-6 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-lg font-bold transition-colors",
                  isActive(item.href)
                    ? "bg-claro text-azul"
                    : "text-noche hover:bg-claro"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid gap-2">
            <BotonLink href={REGISTER_URL}>Probalo 7 días gratis</BotonLink>
            <BotonLink href={LOGIN_URL} tono="bordeAzul">
              Iniciar sesión
            </BotonLink>
          </div>
        </div>
      )}
    </header>
  );
}
