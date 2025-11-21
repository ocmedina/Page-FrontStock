import Header from "../components/Header";
import Footer from "../components/Footer";
import PricingCards from "../components/pricing/PricingCards";
import ComparisonTable from "../components/pricing/ComparisonTable";
import FAQ from "../components/pricing/FAQ";

export default function Precios() {
  return (
    <>
      <Header />

      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              Planes y Precios
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Elige el plan perfecto para tu negocio. Sin permanencia, cancela
              cuando quieras.
            </p>
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="font-semibold">
                30 días de prueba gratis en todos los planes
              </span>
            </div>
          </div>

          <PricingCards />
          <ComparisonTable />
          <FAQ />

          {/* Final CTA */}
          <div className="mt-16 text-center">
            <h2 className="text-3xl font-bold mb-4">
              ¿Tienes alguna pregunta?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Nuestro equipo está listo para ayudarte a elegir el plan perfecto
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105">
                Comenzar Prueba Gratis
              </button>
              <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg text-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all">
                Contactar Ventas
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
