"use client";

import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { HiSearch, HiChevronDown, HiQuestionMarkCircle, HiBookOpen, HiChatAlt, HiMail } from "react-icons/hi";

export default function Ayuda() {
    const [searchQuery, setSearchQuery] = useState("");
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const categories = [
        {
            icon: <HiQuestionMarkCircle className="w-8 h-8" />,
            title: "Preguntas Frecuentes",
            description: "Respuestas a las dudas más comunes",
            color: "bg-blue-50 text-blue-600",
        },
        {
            icon: <HiBookOpen className="w-8 h-8" />,
            title: "Guías y Tutoriales",
            description: "Aprende a usar FrontStock paso a paso",
            color: "bg-purple-50 text-purple-600",
        },
        {
            icon: <HiChatAlt className="w-8 h-8" />,
            title: "Soporte en Vivo",
            description: "Chatea con nuestro equipo",
            color: "bg-green-50 text-green-600",
        },
        {
            icon: <HiMail className="w-8 h-8" />,
            title: "Contacto",
            description: "Envíanos un mensaje",
            color: "bg-orange-50 text-orange-600",
        },
    ];

    const faqs = [
        {
            question: "¿Cómo empiezo a usar FrontStock?",
            answer:
                "Después de registrarte, puedes comenzar agregando tus productos en la sección de Inventario. Luego configura tus clientes y proveedores, y estarás listo para realizar tu primera venta desde el POS.",
        },
        {
            question: "¿Puedo usar FrontStock en múltiples dispositivos?",
            answer:
                "Sí, FrontStock es una aplicación web responsive que funciona en cualquier dispositivo con navegador: PC, tablet o smartphone. Tus datos se sincronizan automáticamente en la nube.",
        },
        {
            question: "¿Cómo funciona el sistema de inventario?",
            answer:
                "El inventario se actualiza automáticamente con cada venta y compra. Puedes configurar alertas de stock bajo, gestionar precios diferenciados (mayorista/minorista) y ver estadísticas en tiempo real.",
        },
        {
            question: "¿Qué métodos de pago puedo registrar?",
            answer:
                "FrontStock soporta efectivo, transferencia, pago mixto (efectivo + transferencia), fiado, Mercado Pago y cuenta corriente. Puedes registrar múltiples formas de pago en una misma venta.",
        },
        {
            question: "¿Cómo genero reportes de ventas?",
            answer:
                "En el Dashboard encontrarás reportes automáticos de ventas diarias, semanales y mensuales. También puedes exportar datos a Excel o PDF para análisis más detallados.",
        },
        {
            question: "¿Los datos están seguros?",
            answer:
                "Sí, todos los datos se almacenan de forma segura en la nube con encriptación. Realizamos backups automáticos diarios y tienes control total sobre los permisos de usuario.",
        },
        {
            question: "¿Puedo gestionar múltiples usuarios?",
            answer:
                "Sí, puedes crear usuarios con diferentes roles y permisos. Por ejemplo, puedes tener vendedores con acceso solo al POS, o repartidores con acceso solo a la vista de pedidos.",
        },
        {
            question: "¿Cómo funciona el sistema de pedidos?",
            answer:
                "Puedes crear pedidos desde el sistema, asignarles estados (pendiente, entregado, cancelado), generar remitos profesionales y usar la vista de reparto optimizada para delivery.",
        },
    ];

    const filteredFaqs = faqs.filter(
        (faq) =>
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <>
            <Header />

            <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-indigo-50 via-white to-violet-50">
                <div className="container mx-auto max-w-6xl">
                    {/* Hero */}
                    <div className="text-center mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent mb-6">
                            Centro de Ayuda
                        </h1>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
                            ¿En qué podemos ayudarte hoy?
                        </p>

                        {/* Search Bar */}
                        <div className="max-w-2xl mx-auto relative">
                            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Buscar en la ayuda..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-14 pr-4 py-4 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-lg"
                            />
                        </div>
                    </div>

                    {/* Categories */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {categories.map((category, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                            >
                                <div
                                    className={`w-16 h-16 ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                                >
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">
                                    {category.title}
                                </h3>
                                <p className="text-slate-600">{category.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* FAQs */}
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
                        <h2 className="text-3xl font-bold text-slate-900 mb-8">
                            Preguntas Frecuentes
                        </h2>
                        <div className="space-y-4">
                            {filteredFaqs.map((faq, index) => (
                                <div
                                    key={index}
                                    className="border border-slate-200 rounded-xl overflow-hidden"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                        className="w-full px-6 py-4 flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                                    >
                                        <span className="font-semibold text-slate-900">
                                            {faq.question}
                                        </span>
                                        <HiChevronDown
                                            className={`w-5 h-5 text-slate-600 transition-transform ${openFaq === index ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>
                                    {openFaq === index && (
                                        <div className="px-6 py-4 bg-white">
                                            <p className="text-slate-600 leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {filteredFaqs.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-slate-500">
                                    No se encontraron resultados para "{searchQuery}"
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Contact CTA */}
                    <div className="mt-16 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl shadow-xl p-8 text-white text-center">
                        <h2 className="text-3xl font-bold mb-4">
                            ¿No encontraste lo que buscabas?
                        </h2>
                        <p className="text-xl text-indigo-100 mb-6">
                            Nuestro equipo de soporte está listo para ayudarte
                        </p>
                        <a
                            href="/contacto"
                            className="inline-block px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors"
                        >
                            Contactar Soporte
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
