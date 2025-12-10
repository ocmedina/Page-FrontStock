import {
  HiCalculator,
  HiCube,
  HiUserGroup,
  HiClipboardList,
  HiChartBar,
  HiLockClosed,
  HiArrowRight
} from "react-icons/hi";
import Link from "next/link";

export default function Features() {
  const features = [
    {
      title: "Punto de Venta Rápido",
      description:
        "Sistema POS optimizado con atajos de teclado, múltiples pestañas y métodos de pago flexibles.",
      icon: <HiCalculator className="w-6 h-6" />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Gestión de Inventario",
      description:
        "Control completo de stock en tiempo real con alertas, precios diferenciados y estadísticas visuales.",
      icon: <HiCube className="w-6 h-6" />,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "Clientes y Proveedores",
      description:
        "Gestión completa con control de deuda, historial de compras y registro de pagos automático.",
      icon: <HiUserGroup className="w-6 h-6" />,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Sistema de Pedidos",
      description:
        "Crea pedidos, genera remitos profesionales y optimiza tus entregas con la vista de reparto.",
      icon: <HiClipboardList className="w-6 h-6" />,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Reportes y Análisis",
      description:
        "Dashboard con métricas clave, gráficos de ventas y análisis de rentabilidad en tiempo real.",
      icon: <HiChartBar className="w-6 h-6" />,
      color: "bg-rose-50 text-rose-600",
    },
    {
      title: "Seguridad Total",
      description:
        "Usuarios con roles personalizables, backup automático en la nube y auditoría completa.",
      icon: <HiLockClosed className="w-6 h-6" />,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Todo lo que necesitas para crecer
          </h2>
          <p className="text-lg text-slate-600">
            Herramientas potentes diseñadas para simplificar la gestión diaria
            de tu negocio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div
                className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/caracteristicas"
            className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
          >
            Ver todas las características
            <HiArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
