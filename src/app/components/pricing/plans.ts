/**
 * Planes de Frontstock. Copiados de frontstock/src/config/plans.ts y de
 * frontstock/src/lib/features.ts (qué función habilita cada plan).
 * Si cambian los precios o los límites en el sistema, actualizar acá también.
 */
export type PlanId = "free" | "entrepreneur" | "business" | "enterprise";

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  description: string;
  recommended?: boolean;
  limits: { users: string; products: string; history: string; branches: string; registers: string };
  highlights: string[];
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Gratuito",
    price: 0,
    description: "Para empezar a vender.",
    limits: { users: "1", products: "100", history: "1 mes", branches: "1", registers: "1" },
    highlights: ["Punto de venta, stock y clientes", "Compras y proveedores", "Comprobante interno en 80 mm y A4"],
  },
  {
    id: "entrepreneur",
    name: "Emprendedor",
    price: 25000,
    description: "Para negocios que facturan.",
    recommended: true,
    limits: { users: "3", products: "1.000", history: "6 meses", branches: "1", registers: "2" },
    highlights: ["Factura electrónica de ARCA", "Cuentas corrientes y cobros", "Presupuestos", "Links de pago de Mercado Pago"],
  },
  {
    id: "business",
    name: "Negocio",
    price: 50000,
    description: "Para la operación completa.",
    limits: { users: "10", products: "Sin límite", history: "Sin límite", branches: "1", registers: "Sin límite" },
    highlights: [
      "Todo lo del Emprendedor",
      "Pedidos y reparto",
      "Descuentos, promociones y listas de precios",
      "Cheques, reportes contables y Libro IVA",
      "Controlador fiscal Epson",
    ],
  },
  {
    id: "enterprise",
    name: "Empresarial",
    price: 90000,
    description: "Sin límite de usuarios, con implementación.",
    limits: { users: "Sin límite", products: "Sin límite", history: "Sin límite", branches: "1", registers: "Sin límite" },
    highlights: ["Todo lo del Negocio", "Implementación y configuración asistida", "Integraciones", "Soporte prioritario"],
  },
];

/** Filas de la comparación: true / false o un texto por plan, en el orden de PLANS. */
export const COMPARISON: { group: string; rows: { label: string; values: (boolean | string)[] }[] }[] = [
  {
    group: "Límites",
    rows: [
      { label: "Usuarios", values: ["1", "3", "10", "Sin límite"] },
      { label: "Productos", values: ["100", "1.000", "Sin límite", "Sin límite"] },
      { label: "Historial de ventas", values: ["1 mes", "6 meses", "Sin límite", "Sin límite"] },
      { label: "Cajas", values: ["1", "2", "Sin límite", "Sin límite"] },
      { label: "Sucursales", values: ["1", "1", "1, o más a medida", "1, o más a medida"] },
    ],
  },
  {
    group: "Funciones",
    rows: [
      { label: "Punto de venta, stock y clientes", values: [true, true, true, true] },
      { label: "Factura electrónica de ARCA", values: [false, true, true, true] },
      { label: "Cuentas corrientes y cobros", values: [false, true, true, true] },
      { label: "Presupuestos", values: [false, true, true, true] },
      { label: "Links de pago de Mercado Pago", values: [false, true, true, true] },
      { label: "Pedidos y reparto", values: [false, false, true, true] },
      { label: "Descuentos, promociones y listas de precios", values: [false, false, true, true] },
      { label: "Cartera de cheques", values: [false, false, true, true] },
      { label: "Reportes contables y Libro IVA", values: [false, false, true, true] },
      { label: "Controlador fiscal", values: [false, false, true, true] },
    ],
  },
  {
    group: "Acompañamiento",
    rows: [
      { label: "Implementación y configuración asistida", values: [false, false, false, true] },
      { label: "Integraciones", values: [false, false, false, true] },
      { label: "Soporte prioritario", values: [false, false, false, true] },
    ],
  },
];

export const formatArs = (n: number) => (n === 0 ? "$ 0" : "$ " + n.toLocaleString("es-AR"));
