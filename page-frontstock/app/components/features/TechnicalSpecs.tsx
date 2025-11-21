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
      <h2 className="text-3xl font-bold mb-6">📱 Características Técnicas</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {technicalFeatures.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <svg
              className="w-6 h-6 text-blue-400 shrink-0 mt-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-gray-100">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
