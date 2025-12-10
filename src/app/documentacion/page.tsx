"use client";

import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
import {
    HiCash,
    HiCube,
    HiUserGroup,
    HiClipboardList,
    HiChartBar,
    HiCog,
    HiPlay,
    HiBookOpen,
} from "react-icons/hi";

export default function Documentacion() {
    const [activeSection, setActiveSection] = useState("inicio");

    const sections = [
        { id: "inicio", title: "Inicio Rápido", icon: <HiPlay className="w-5 h-5" /> },
        { id: "pos", title: "Punto de Venta", icon: <HiCash className="w-5 h-5" /> },
        { id: "inventario", title: "Inventario", icon: <HiCube className="w-5 h-5" /> },
        { id: "clientes", title: "Clientes", icon: <HiUserGroup className="w-5 h-5" /> },
        { id: "pedidos", title: "Pedidos", icon: <HiClipboardList className="w-5 h-5" /> },
        { id: "reportes", title: "Reportes", icon: <HiChartBar className="w-5 h-5" /> },
        { id: "configuracion", title: "Configuración", icon: <HiCog className="w-5 h-5" /> },
    ];

    const content: Record<string, any> = {
        inicio: {
            title: "Guía de Inicio Rápido",
            description: "Aprende los conceptos básicos para comenzar a usar FrontStock",
            steps: [
                {
                    title: "1. Configura tu Negocio",
                    content:
                        "Completa la información de tu empresa en Configuración: nombre, logo, datos de contacto y preferencias del sistema.",
                },
                {
                    title: "2. Agrega tus Productos",
                    content:
                        "Ve a Inventario y comienza a cargar tus productos. Puedes hacerlo uno por uno o importar desde un archivo Excel.",
                },
                {
                    title: "3. Registra tus Clientes",
                    content:
                        "En la sección Clientes, agrega la información de tus compradores habituales para un seguimiento más eficiente.",
                },
                {
                    title: "4. Realiza tu Primera Venta",
                    content:
                        "Accede al POS, busca productos con F10, agrega al carrito y procesa el pago. ¡Así de simple!",
                },
                {
                    title: "5. Revisa tus Reportes",
                    content:
                        "En el Dashboard encontrarás estadísticas en tiempo real de tus ventas, productos más vendidos y estado de caja.",
                },
            ],
        },
        pos: {
            title: "Sistema de Punto de Venta",
            description: "Guía completa del módulo POS",
            steps: [
                {
                    title: "Atajos de Teclado",
                    content:
                        "F10: Buscar productos | Enter: Agregar al carrito | F2: Finalizar venta | ESC: Cancelar",
                },
                {
                    title: "Múltiples Métodos de Pago",
                    content:
                        "Acepta efectivo, transferencia, pago mixto, fiado, Mercado Pago y cuenta corriente en una misma venta.",
                },
                {
                    title: "Pestañas Múltiples",
                    content:
                        "Maneja varias ventas simultáneamente usando el sistema de pestañas. Ideal para atención rápida.",
                },
                {
                    title: "Descuentos y Promociones",
                    content:
                        "Aplica descuentos por producto o sobre el total de la venta. Configura promociones especiales.",
                },
            ],
        },
        inventario: {
            title: "Gestión de Inventario",
            description: "Control total de tu stock",
            steps: [
                {
                    title: "Agregar Productos",
                    content:
                        "Completa nombre, código SKU, precio mayorista/minorista, stock inicial y categoría.",
                },
                {
                    title: "Alertas de Stock Bajo",
                    content:
                        "Configura niveles mínimos de stock y recibe alertas cuando un producto esté por agotarse.",
                },
                {
                    title: "Precios Diferenciados",
                    content:
                        "Define precios diferentes para ventas mayoristas y minoristas. El sistema los aplica automáticamente.",
                },
                {
                    title: "Importación Masiva",
                    content:
                        "Importa cientos de productos desde Excel en segundos. Descarga nuestra plantilla de ejemplo.",
                },
            ],
        },
        clientes: {
            title: "Gestión de Clientes",
            description: "Administra tu cartera de clientes",
            steps: [
                {
                    title: "Fichas de Cliente",
                    content:
                        "Guarda nombre, teléfono, email, dirección y tipo de cliente (mayorista/minorista).",
                },
                {
                    title: "Control de Deuda",
                    content:
                        "El sistema calcula automáticamente la deuda de cada cliente por ventas fiadas o en cuenta corriente.",
                },
                {
                    title: "Historial de Compras",
                    content:
                        "Consulta todas las compras realizadas por un cliente, fechas, montos y productos adquiridos.",
                },
                {
                    title: "Registro de Pagos",
                    content:
                        "Registra pagos parciales o totales. El sistema distribuye automáticamente entre las deudas pendientes.",
                },
            ],
        },
        pedidos: {
            title: "Sistema de Pedidos",
            description: "Gestiona pedidos y entregas",
            steps: [
                {
                    title: "Crear Pedidos",
                    content:
                        "Genera pedidos desde el sistema, asigna cliente, productos y método de entrega.",
                },
                {
                    title: "Estados de Pedido",
                    content:
                        "Marca pedidos como pendientes, entregados o cancelados. Filtra por estado para mejor organización.",
                },
                {
                    title: "Remitos Profesionales",
                    content:
                        "Genera remitos en formato A4 o térmico (80mm) con logo de tu negocio y datos del cliente.",
                },
                {
                    title: "Vista de Reparto",
                    content:
                        "Interfaz optimizada para repartidores con información de entregas del día y direcciones.",
                },
            ],
        },
        reportes: {
            title: "Reportes y Análisis",
            description: "Toma decisiones basadas en datos",
            steps: [
                {
                    title: "Dashboard en Tiempo Real",
                    content:
                        "Visualiza métricas clave: ventas del día, productos más vendidos, estado de caja y alertas.",
                },
                {
                    title: "Reportes de Ventas",
                    content:
                        "Consulta ventas por día, semana, mes o rango personalizado. Exporta a Excel o PDF.",
                },
                {
                    title: "Análisis de Rentabilidad",
                    content:
                        "Identifica qué productos generan más ganancia y cuáles tienen bajo rendimiento.",
                },
                {
                    title: "Gráficos y Tendencias",
                    content:
                        "Visualiza tendencias de ventas con gráficos interactivos. Proyecta demanda futura.",
                },
            ],
        },
        configuracion: {
            title: "Configuración del Sistema",
            description: "Personaliza FrontStock a tu medida",
            steps: [
                {
                    title: "Datos del Negocio",
                    content:
                        "Configura nombre, logo, dirección, teléfono y email de tu empresa.",
                },
                {
                    title: "Usuarios y Permisos",
                    content:
                        "Crea usuarios con roles específicos: administrador, vendedor, repartidor, etc.",
                },
                {
                    title: "Preferencias del Sistema",
                    content:
                        "Ajusta moneda, formato de fecha, zona horaria y otras preferencias regionales.",
                },
                {
                    title: "Backup y Seguridad",
                    content:
                        "Los backups automáticos se realizan diariamente. Descarga copias manuales cuando lo necesites.",
                },
            ],
        },
    };

    const currentContent = content[activeSection];

    return (
        <>
            <Header />

            <section className="pt-32 pb-20 px-6 bg-slate-50">
                <div className="container mx-auto max-w-7xl">
                    {/* Hero */}
                    <div className="text-center mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent mb-6">
                            Documentación
                        </h1>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            Guías completas y tutoriales para aprovechar al máximo FrontStock
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-4 gap-8">
                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sticky top-24">
                                <h3 className="font-bold text-slate-900 mb-4 px-2">
                                    Contenidos
                                </h3>
                                <nav className="space-y-1">
                                    {sections.map((section) => (
                                        <button
                                            key={section.id}
                                            onClick={() => setActiveSection(section.id)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeSection === section.id
                                                    ? "bg-indigo-50 text-indigo-600 font-semibold"
                                                    : "text-slate-600 hover:bg-slate-50"
                                                }`}
                                        >
                                            {section.icon}
                                            <span>{section.title}</span>
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-bold text-slate-900 mb-3">
                                        {currentContent.title}
                                    </h2>
                                    <p className="text-lg text-slate-600">
                                        {currentContent.description}
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    {currentContent.steps.map((step: any, index: number) => (
                                        <div
                                            key={index}
                                            className="border-l-4 border-indigo-500 pl-6 py-2"
                                        >
                                            <h3 className="text-xl font-bold text-slate-900 mb-2">
                                                {step.title}
                                            </h3>
                                            <p className="text-slate-600 leading-relaxed">
                                                {step.content}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                {/* Video Tutorial Placeholder */}
                                <div className="mt-12 bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-8 text-center">
                                    <HiBookOpen className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                                        Video Tutorial
                                    </h3>
                                    <p className="text-slate-600 mb-4">
                                        Próximamente: videos tutoriales paso a paso
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="mt-16 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl shadow-xl p-8 text-white text-center">
                        <h2 className="text-3xl font-bold mb-4">
                            ¿Necesitas ayuda personalizada?
                        </h2>
                        <p className="text-xl text-indigo-100 mb-6">
                            Agenda una sesión de capacitación con nuestro equipo
                        </p>
                        <Link
                            href="/contacto"
                            className="inline-block px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors"
                        >
                            Solicitar Capacitación
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
