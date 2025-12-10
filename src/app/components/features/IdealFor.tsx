import { HiOfficeBuilding, HiBriefcase } from "react-icons/hi";

export default function IdealFor() {
  return (
    <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-blue-100">
          <HiBriefcase className="w-6 h-6 text-blue-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Ideal Para</h2>
      </div>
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
            <HiOfficeBuilding className="w-6 h-6 text-blue-600 shrink-0" />
            <span className="font-medium text-gray-800">{business}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
