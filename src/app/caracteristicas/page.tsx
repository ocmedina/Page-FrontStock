"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";
import FeatureList from "../components/features/FeatureList";
import TechnicalSpecs from "../components/features/TechnicalSpecs";
import IdealFor from "../components/features/IdealFor";
import { useModal } from "../context/ModalContext";

export default function Caracteristicas() {
  const { openDemoModal } = useModal();
  return (
    <>
      <Header />

      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              Características Completas
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Todo lo que necesitas para gestionar tu negocio de manera
              profesional y eficiente
            </p>
          </div>

          <FeatureList />
          <TechnicalSpecs />
          <IdealFor />

          {/* CTA */}
          <div className="mt-16 text-center">
            <h2 className="text-3xl font-bold mb-4">¿Listo para empezar?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Prueba FrontStock gratis por 7 días. No necesitas tarjeta de
              crédito.
            </p>
            <button
              onClick={openDemoModal}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105">
              Comenzar Prueba Gratuita
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
