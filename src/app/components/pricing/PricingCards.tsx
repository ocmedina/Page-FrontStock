"use client";

import { useState } from "react";

export default function PricingCards() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );

  const plans = [
    {
      name: "Emprendedor",
      price: billingCycle === "monthly" ? "15.000" : "150.000",
      description: "Ideal para negocios que recién comienzan.",
      features: [
        "1 Usuario",
        "Hasta 1000 productos",
        "Control de Stock Básico",
        "Soporte por Email",
      ],
      highlight: false,
    },
    {
      name: "Pyme",
      price: billingCycle === "monthly" ? "30.000" : "300.000",
      description: "Para negocios en crecimiento con más necesidades.",
      features: [
        "3 Usuarios",
        "Productos Ilimitados",
        "Múltiples Depósitos",
        "Reportes Avanzados",
        "Soporte Prioritario",
      ],
      highlight: true,
    },
    {
      name: "Empresa",
      price: billingCycle === "monthly" ? "50.000" : "500.000",
      description: "Solución completa para grandes volúmenes.",
      features: [
        "Usuarios Ilimitados",
        "API Access",
        "Marca Blanca",
        "Gerente de Cuenta Dedicado",
        "SLA Garantizado",
      ],
      highlight: false,
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Planes simples y transparentes
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Elige el plan que mejor se adapte a tu etapa de crecimiento.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span
              className={`text-sm font-medium ${
                billingCycle === "monthly" ? "text-slate-900" : "text-slate-500"
              }`}
            >
              Mensual
            </span>
            <button
              onClick={() =>
                setBillingCycle(
                  billingCycle === "monthly" ? "yearly" : "monthly"
                )
              }
              className="relative w-14 h-8 bg-indigo-100 rounded-full p-1 transition-colors duration-300 focus:outline-none"
            >
              <div
                className={`w-6 h-6 bg-indigo-600 rounded-full shadow-md transform transition-transform duration-300 ${
                  billingCycle === "yearly" ? "translate-x-6" : "translate-x-0"
                }`}
              ></div>
            </button>
            <span
              className={`text-sm font-medium ${
                billingCycle === "yearly" ? "text-slate-900" : "text-slate-500"
              }`}
            >
              Anual{" "}
              <span className="text-indigo-600 text-xs font-bold ml-1">
                -20% OFF
              </span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl p-8 transition-all duration-300 ${
                plan.highlight
                  ? "shadow-2xl border-2 border-indigo-500 scale-105 z-10"
                  : "shadow-lg border border-slate-100 hover:shadow-xl"
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  Más Popular
                </div>
              )}

              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {plan.name}
              </h3>
              <p className="text-slate-500 text-sm mb-6">{plan.description}</p>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold text-slate-900">
                  ARS ${plan.price}
                </span>
                <span className="text-slate-500">/mes</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-sm text-slate-600"
                  >
                    <svg
                      className="w-5 h-5 text-green-500 shrink-0"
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
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${
                  plan.highlight
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:shadow-lg hover:shadow-indigo-500/30"
                    : "bg-slate-50 text-slate-900 hover:bg-slate-100"
                }`}
              >
                Comenzar Ahora
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
