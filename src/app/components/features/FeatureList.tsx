import {
  HiCash,
  HiCube,
  HiUserGroup,
  HiClipboardList,
  HiOfficeBuilding,
  HiChartBar,
  HiDocumentText,
  HiLockClosed,
  HiCog,
  HiCreditCard,
  HiCheck
} from "react-icons/hi";

export default function FeatureList() {
  const features = [
    {
      category: "Punto de Venta (POS)",
      icon: <HiCash className="w-6 h-6" />,
      color: "blue",
      items: [
        "Sistema de ventas rápido con múltiples pestañas simultáneas",
        "Búsqueda de productos con atajos de teclado (F10)",
        "Navegación con flechas para selección rápida",
        "Múltiples métodos de pago: efectivo, transferencia, mixto, fiado, Mercado Pago, cuenta corriente",
        "Registro de gastos y movimientos de caja",
        "Control de caja flotante inicial",
        "Anulación de ventas con registro de auditoría",
      ],
    },
    {
      category: "Gestión de Inventario",
      icon: <HiCube className="w-6 h-6" />,
      color: "purple",
      items: [
        "Control completo de stock en tiempo real",
        "Filtros inteligentes: sin stock, stock bajo, con stock",
        "Panel de estadísticas visuales",
        "Precios diferenciados: mayorista y minorista",
        "Importación masiva de productos",
        "Alertas de stock bajo",
        "Códigos SKU automáticos",
      ],
    },
    {
      category: "Gestión de Clientes",
      icon: <HiUserGroup className="w-6 h-6" />,
      color: "green",
      items: [
        "Fichas completas con información de contacto",
        "Tipos de cliente: mayorista/minorista",
        "Dirección y referencia para entregas",
        "Control de deuda automático (fiado y cuenta corriente)",
        "Historial completo de compras",
        "Registro de pagos con distribución automática",
        "Filtros por tipo de cliente y estado de deuda",
      ],
    },
    {
      category: "Sistema de Pedidos",
      icon: <HiClipboardList className="w-6 h-6" />,
      color: "yellow",
      items: [
        "Creación rápida de pedidos",
        "Estados: pendiente, entregado, cancelado",
        "Seguimiento de pagos pendientes",
        "Generación de remitos profesionales (A4 y térmicos)",
        "Información completa del cliente en remitos",
        "Vista de reparto optimizada para delivery",
        "Modificación y edición de pedidos",
      ],
    },
    {
      category: "Gestión de Proveedores",
      icon: <HiOfficeBuilding className="w-6 h-6" />,
      color: "red",
      items: [
        "Control de proveedores y sus productos",
        "Registro de compras con actualización automática de stock",
        "Historial de transacciones (compras y pagos)",
        "Control de deuda con proveedores",
        "Sistema de créditos a favor (deuda negativa)",
        "Pago directo desde ventas",
        "Filtros por estado de deuda",
      ],
    },
    {
      category: "Reportes y Análisis",
      icon: <HiChartBar className="w-6 h-6" />,
      color: "indigo",
      items: [
        "Dashboard con métricas clave",
        "Gráficos de ventas y tendencias",
        "Reportes de productos más vendidos",
        "Análisis de rentabilidad",
        "Ventas por período",
        "Estado de caja",
        "Movimientos diarios",
      ],
    },
    {
      category: "Documentación",
      icon: <HiDocumentText className="w-6 h-6" />,
      color: "pink",
      items: [
        "Remitos profesionales en formato A4",
        "Remitos térmicos para impresoras de 80mm",
        "Logo personalizable del negocio",
        "PDFs descargables e imprimibles",
        "Información completa del cliente y entrega",
      ],
    },
    {
      category: "Sistema de Usuarios",
      icon: <HiLockClosed className="w-6 h-6" />,
      color: "teal",
      items: [
        "Roles y permisos personalizables",
        "Control de acceso por sección",
        "Vista especial para repartidores",
        "Cambio de contraseña seguro",
        "Auditoría de acciones",
      ],
    },
    {
      category: "Configuración",
      icon: <HiCog className="w-6 h-6" />,
      color: "orange",
      items: [
        "Personalización de datos del negocio",
        "Logo empresarial",
        "Gestión de usuarios y permisos",
        "Ajustes de visualización",
        "Modo debug para desarrollo",
      ],
    },
    {
      category: "Métodos de Pago Avanzados",
      icon: <HiCreditCard className="w-6 h-6" />,
      color: "cyan",
      items: [
        "Efectivo: Pago tradicional en efectivo",
        "Transferencia: Pagos bancarios",
        "Pago Mixto: Combinación efectivo + transferencia",
        "Fiado: Cuenta pendiente de cobro",
        "Mercado Pago: Integración de pagos digitales",
        "Cuenta Corriente: Sistema de crédito para clientes frecuentes",
      ],
    },
  ];

  return (
    <div className="space-y-12">
      {features.map((feature, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-2 rounded-lg bg-${feature.color}-100 text-${feature.color}-600`}>
              {feature.icon}
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              {feature.category}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {feature.items.map((item, itemIndex) => (
              <div key={itemIndex} className="flex items-start gap-3">
                <HiCheck className="w-6 h-6 text-green-500 shrink-0 mt-1" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
