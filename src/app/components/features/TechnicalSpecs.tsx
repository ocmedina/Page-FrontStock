import { HiCheckCircle, HiDeviceMobile } from "react-icons/hi";

export default function TechnicalSpecs() {
  const technicalFeatures = [
    "Interfaz responsive (funciona en PC, tablet y móvil)",
    "Diseño moderno con gradientes",
    "Atajos de teclado para operaciones rápidas",
    "Notificaciones en tiempo real",
    "Sistema de actualizaciones integrado",
    "Base de datos en la nube (Supabase)",
    "Seguridad con autenticación avanzada",
    "Campanita de novedades",
    "Historial de actualizaciones",
    "Sistema de suscripción mensual",
  ];

  return (
    <div className="mt-12 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg p-8 text-white">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-blue-500/20">
          <HiDeviceMobile className="w-6 h-6 text-blue-400" />
        </div>
        <h2 className="text-3xl font-bold">Características Técnicas</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {technicalFeatures.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <HiCheckCircle className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
            <span className="text-gray-100">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
