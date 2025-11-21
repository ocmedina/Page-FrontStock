export default function CTA() {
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
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 hover:scale-105 transition-all duration-300 shadow-lg">
              Comenzar Prueba Gratis de 14 Días
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-bold rounded-xl border-2 border-white hover:bg-white/10 transition-all duration-300">
              Hablar con Ventas
            </button>
          </div>

          <p className="mt-8 text-indigo-100 text-sm">
            ✓ Sin tarjeta de crédito &nbsp;&nbsp;•&nbsp;&nbsp; ✓ Configuración
            en minutos &nbsp;&nbsp;•&nbsp;&nbsp; ✓ Soporte en español
          </p>
        </div>
      </div>
    </section>
  );
}
