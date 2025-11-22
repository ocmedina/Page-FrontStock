import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 relative">
                <Image
                  src="/images/LOGO.png"
                  alt="FrontStock Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-lg font-bold text-white">FrontStock</span>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              Gestión simple y eficiente para tu negocio.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-bold mb-3 text-sm">Producto</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/caracteristicas"
                  className="text-sm hover:text-indigo-400 transition-colors"
                >
                  Características
                </Link>
              </li>
              <li>
                <Link
                  href="/precios"
                  className="text-sm hover:text-indigo-400 transition-colors"
                >
                  Precios
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-sm hover:text-indigo-400 transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-3 text-sm">Soporte</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/contacto"
                  className="text-sm hover:text-indigo-400 transition-colors"
                >
                  Centro de Ayuda
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors"
                >
                  Documentación
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors"
                >
                  Términos de Servicio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-slate-400">
            <p>
              © {new Date().getFullYear()} FrontStock. Todos los derechos
              reservados.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-indigo-400 transition-colors">
                Privacidad
              </a>
              <a href="#" className="hover:text-indigo-400 transition-colors">
                Términos
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
