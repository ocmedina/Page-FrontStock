export default function FAQ() {
  const faqs = [
    {
      question: "¿Necesito tarjeta de crédito para la prueba gratuita?",
      answer:
        "No, puedes probar FrontStock por 30 días completamente gratis sin necesidad de ingresar datos de tarjeta de crédito.",
    },
    {
      question: "¿Puedo cambiar de plan en cualquier momento?",
      answer:
        "Sí, puedes cambiar tu plan cuando lo necesites. Los cambios se aplican inmediatamente y el precio se ajusta proporcionalmente.",
    },
    {
      question: "¿Qué métodos de pago aceptan?",
      answer:
        "Aceptamos tarjetas de crédito, débito, transferencias bancarias y Mercado Pago.",
    },
    {
      question: "¿Los datos están seguros?",
      answer:
        "Absolutamente. Usamos encriptación de nivel bancario y realizamos backups automáticos diarios. Tus datos están protegidos en la nube.",
    },
    {
      question: "¿Hay contratos o permanencia mínima?",
      answer:
        "No, todos nuestros planes son sin contrato. Puedes cancelar cuando quieras sin penalizaciones.",
    },
    {
      question: "¿Incluye actualizaciones?",
      answer:
        "Sí, todas las actualizaciones y nuevas funcionalidades están incluidas en tu suscripción sin costo adicional.",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-3xl font-bold text-center mb-8">
        Preguntas Frecuentes
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        {faqs.map((faq, index) => (
          <div key={index} className="border-l-4 border-blue-500 pl-4">
            <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
            <p className="text-gray-600">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
