export default function IdealFor() {
  return (
    <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-900">💼 Ideal Para</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          "Almacenes y despensas",
          "Distribuidoras",
          "Negocios con ventas mayoristas/minoristas",
          "Comercios con delivery",
          "Empresas que manejan proveedores múltiples",
          "Negocios que necesitan control de crédito a clientes",
        ].map((business, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg"
          >
            <svg
              className="w-6 h-6 text-blue-600 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            <span className="font-medium text-gray-800">{business}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
