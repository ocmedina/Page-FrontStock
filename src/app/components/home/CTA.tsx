"use client";

import { HiCheckCircle } from "react-icons/hi";
import { useModal } from "../../context/ModalContext";

export default function CTA() {
  const { openDemoModal } = useModal();
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600"></div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            ¿Listo para transformar tu negocio?
          </h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Únete a cientos de emprendedores que ya están optimizando sus
            operaciones con FrontStock.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={openDemoModal}
              className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-bold rounded-xl border-2 border-white hover:bg-white/10 transition-all duration-300">
              Hablar con Ventas
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-indigo-100 text-sm">
            <div className="flex items-center gap-1">
              <HiCheckCircle className="w-5 h-5" />
              <span>Sin tarjeta de crédito</span>
            </div>
            <span className="hidden sm:inline">•</span>
            <div className="flex items-center gap-1">
              <HiCheckCircle className="w-5 h-5" />
              <span>Configuración en minutos</span>
            </div>
            <span className="hidden sm:inline">•</span>
            <div className="flex items-center gap-1">
              <HiCheckCircle className="w-5 h-5" />
              <span>Soporte en español</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
