import { Plus } from "lucide-react";

/** Preguntas frecuentes sobre planes, con respuestas que coinciden con cómo funciona el sistema. */
const FAQS = [
  {
    q: "¿Puedo empezar gratis?",
    a: "Sí. Los primeros 7 días tenés todas las funciones, sin tarjeta. Después elegís un plan o seguís en el Gratuito, que no vence: 1 usuario, hasta 100 productos y el último mes de historial. No se pierde nada de lo cargado.",
  },
  {
    q: "¿Cómo se paga la suscripción?",
    a: "Con Mercado Pago, mes a mes. No hay contrato ni permanencia mínima.",
  },
  {
    q: "¿Qué pasa si llego al límite de mi plan?",
    a: "El sistema te avisa cuando llegás al máximo de usuarios o productos. Para seguir sumando, cambiás de plan desde Configuración, en el momento.",
  },
  {
    q: "¿Qué necesito para facturar con ARCA (ex AFIP)?",
    a: "Un plan Emprendedor o superior, tu CUIT y el certificado digital de ARCA. Se configura desde Facturación AFIP con una guía paso a paso, y se puede probar primero sin emitir facturas reales.",
  },
  {
    q: "¿Y si tengo más de una sucursal?",
    a: "Se arma a medida sobre el plan Negocio, según cuántos locales tengas. Cada uno trabaja con su stock, sus cajas y su gente. Escribinos y te pasamos el precio.",
  },
  {
    q: "¿Las actualizaciones tienen costo?",
    a: "No. Todas las mejoras se publican dentro del sistema y las ves en las novedades, sin instalar nada.",
  },
];

export default function FAQ() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
      <div>
        <h2 className="text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] md:text-5xl">
          Preguntas de antes de empezar
        </h2>
      </div>
      <div className="divide-y divide-noche/15 border-y border-noche/15">
        {FAQS.map((f) => (
          <details key={f.q} className="group py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-bold">
              {f.q}
              <Plus className="h-5 w-5 shrink-0 text-azul transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-3 max-w-2xl font-medium leading-relaxed text-noche/85">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
