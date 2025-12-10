"use client";

import { useModal } from "../context/ModalContext";
import { HiX, HiCheckCircle } from "react-icons/hi";
import { useState } from "react";

export default function DemoModal() {
  const { isDemoModalOpen, closeDemoModal } = useModal();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isDemoModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      company: formData.get("company") as string,
      phone: formData.get("phone") as string,
    };

    try {
      const response = await fetch("/api/send-demo-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Error al enviar la solicitud");
      }

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        closeDemoModal();
      }, 3000);
    } catch (err) {
      setError(
        "Hubo un error al enviar tu solicitud. Por favor intenta nuevamente."
      );
    } finally {
      setIsLoading(false);
    }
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
          <HiX className="w-5 h-5" />
        </button>

        <div className="p-8">
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <HiCheckCircle className="w-8 h-8" />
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

              {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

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
                    name="name"
                    required
                    disabled={isLoading}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-slate-50 focus:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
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
                    name="email"
                    required
                    disabled={isLoading}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-slate-50 focus:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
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
                      name="company"
                      disabled={isLoading}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-slate-50 focus:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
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
                      name="phone"
                      disabled={isLoading}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder="+54 9..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isLoading ? "Enviando..." : "Solicitar Demo"}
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
