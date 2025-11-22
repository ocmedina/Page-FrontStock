"use client";

import { useModal } from "../context/ModalContext";
import { X, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function DemoModal() {
  const { isDemoModalOpen, closeDemoModal } = useModal();
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isDemoModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      closeDemoModal();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={closeDemoModal}
      ></div>

      {/* Modal Panel */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl transform transition-all animate-fade-in-up">
        <button
          onClick={closeDemoModal}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                ¡Solicitud Recibida!
              </h3>
              <p className="text-slate-600">
                Nos pondremos en contacto contigo en breve para coordinar tu
                demo.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Agenda tu Demo Gratuita
                </h2>
                <p className="text-slate-600">
                  Descubre cómo FrontStock puede transformar tu negocio en 30
                  minutos.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    id="modal-name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Email profesional
                  </label>
                  <input
                    type="email"
                    id="modal-email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="tu@empresa.com"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-company"
                      className="block text-sm font-medium text-slate-700 mb-1"
                    >
                      Empresa
                    </label>
                    <input
                      type="text"
                      id="modal-company"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-slate-50 focus:bg-white"
                      placeholder="Nombre empresa"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="block text-sm font-medium text-slate-700 mb-1"
                    >
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      id="modal-phone"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-slate-50 focus:bg-white"
                      placeholder="+54 9..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-1 transition-all duration-300"
                >
                  Solicitar Demo
                </button>

                <p className="text-xs text-center text-slate-500 mt-4">
                  Sin compromiso. No requerimos tarjeta de crédito.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
