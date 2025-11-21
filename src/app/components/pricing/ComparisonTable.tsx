export default function ComparisonTable() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-20">
      <h2 className="text-3xl font-bold text-center mb-8">
        Comparación Detallada
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-4 px-4">Característica</th>
              <th className="text-center py-4 px-4">Básico</th>
              <th className="text-center py-4 px-4 bg-purple-50">
                Profesional
              </th>
              <th className="text-center py-4 px-4">Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                name: "Productos",
                basic: "500",
                pro: "Ilimitados",
                enterprise: "Ilimitados",
              },
              {
                name: "Usuarios",
                basic: "1",
                pro: "3",
                enterprise: "Ilimitados",
              },
              {
                name: "Punto de Venta",
                basic: "✓",
                pro: "✓",
                enterprise: "✓",
              },
              {
                name: "Inventario",
                basic: "✓",
                pro: "✓",
                enterprise: "✓",
              },
              {
                name: "Clientes",
                basic: "Básico",
                pro: "Completo",
                enterprise: "Completo",
              },
              {
                name: "Proveedores",
                basic: "✗",
                pro: "✓",
                enterprise: "✓",
              },
              {
                name: "Pedidos y Remitos",
                basic: "✗",
                pro: "✓",
                enterprise: "✓",
              },
              {
                name: "Reportes",
                basic: "Básicos",
                pro: "Avanzados",
                enterprise: "Avanzados",
              },
              {
                name: "Múltiples Sucursales",
                basic: "✗",
                pro: "✗",
                enterprise: "✓",
              },
              {
                name: "API Personalizada",
                basic: "✗",
                pro: "✗",
                enterprise: "✓",
              },
              {
                name: "Soporte",
                basic: "Email",
                pro: "24/7",
                enterprise: "Dedicado",
              },
            ].map((row, index) => (
              <tr key={index} className="border-b border-gray-100">
                <td className="py-4 px-4 font-medium text-gray-900">
                  {row.name}
                </td>
                <td className="py-4 px-4 text-center text-gray-600">
                  {row.basic}
                </td>
                <td className="py-4 px-4 text-center bg-purple-50 font-medium">
                  {row.pro}
                </td>
                <td className="py-4 px-4 text-center text-gray-600">
                  {row.enterprise}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
