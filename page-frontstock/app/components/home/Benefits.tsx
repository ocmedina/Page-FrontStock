export default function Benefits() {
  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Benefit 1 - Inventario */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="lg:w-1/2 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
              Control Total
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Tu inventario, siempre <br />
              <span className="text-indigo-600">bajo control</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Olvídate de las planillas de cálculo desactualizadas. Con
              FrontStock, cada movimiento se registra automáticamente,
              permitiéndote saber exactamente qué tienes y cuándo reponer.
            </p>

            <ul className="space-y-4">
              {[
                "Alertas de stock bajo automáticas",
                "Historial de movimientos detallado",
                "Soporte para múltiples depósitos",
                "Lectura de códigos de barras",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                    <svg
                      className="w-4 h-4"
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
                  </div>
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:w-1/2 relative animate-fade-in-up delay-200">
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl opacity-20 blur-2xl"></div>
            <div className="relative bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
              <img
                src="/images/Productos.png"
                alt="Control de Inventario FrontStock"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Benefit 2 - Análisis */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          <div className="lg:w-1/2 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 text-violet-600 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-violet-600"></span>
              Análisis Inteligente
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Toma decisiones basadas <br />
              <span className="text-violet-600">en datos reales</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              No adivines qué vender. Nuestro dashboard te muestra los productos
              estrella, las tendencias de temporada y la rentabilidad exacta de
              tu negocio en tiempo real.
            </p>

            <ul className="space-y-4">
              {[
                "Reportes de ventas diarios y mensuales",
                "Análisis de rentabilidad por producto",
                "Proyección de demanda futura",
                "Exportación a Excel y PDF",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                    <svg
                      className="w-4 h-4"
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
                  </div>
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:w-1/2 relative animate-fade-in-up delay-200">
            <div className="absolute -inset-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-2xl opacity-20 blur-2xl"></div>
            <div className="relative bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
              <img
                src="/images/Ventas.png"
                alt="Análisis de Ventas FrontStock"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
