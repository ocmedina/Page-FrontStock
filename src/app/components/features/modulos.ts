/**
 * Todo lo que hace Frontstock, tomado de la sección Actualizaciones del sistema
 * (frontstock/src/lib/updates/topics.ts) y de los planes (src/lib/features.ts).
 */
import type { FrontiPose } from "../fronti/Fronti";

export type Modulo = {
  id: string;
  titulo: string;
  resumen: string;
  items: string[];
  nube: string;
  pose: FrontiPose;
  plan?: string;
  capturas?: { src: string; w: number; h: number; alt: string }[];
};

export const MODULOS: Modulo[] = [
  {
    id: "punto-de-venta",
    titulo: "Punto de venta",
    resumen: "Lector de código de barras, varias ventas abiertas, pago mixto, devoluciones y cambios.",
    nube: "Buscás con *F1* y cobrás con *F12*, sin tocar el mouse.",
    pose: "pulgar",
    items: [
      "Varias ventas abiertas a la vez y ventas suspendidas",
      "Búsqueda por nombre, por código o con lector de código de barras",
      "Efectivo, tarjeta, transferencia, QR de Mercado Pago, Payway, cuenta corriente o pago mixto",
      "Resumen para revisar todo antes de cobrar",
      "Descuento o cambio de precio en el momento, con permiso",
      "Devoluciones y cambios, con la diferencia ya calculada",
      "Ticket, remito o factura, en 80 mm o A4",
      "Historial con filtros, estado de pago y descarga en Excel",
    ],
    capturas: [{ src: "venta", w: 1800, h: 1373, alt: "Punto de venta con cuatro productos en el carrito" }],
  },
  {
    id: "facturacion",
    titulo: "Factura electrónica",
    resumen: "Facturas A, B y C con CAE y QR, notas de crédito, datos por CUIT y controlador fiscal.",
    nube: "Escribís el CUIT y *traigo los datos* de ARCA.",
    pose: "ticket",
    plan: "Desde el plan Emprendedor",
    items: [
      "Facturas A, B y C y notas de crédito, conectadas directo con ARCA (ex AFIP)",
      "Se emite en la misma venta o después, desde el historial",
      "Nombre, domicilio y condición frente al IVA con solo escribir el CUIT",
      "Protección contra facturas repetidas si se corta la conexión",
      "Guía paso a paso para el certificado, y ambiente de prueba",
      "Controlador fiscal Epson TM-T900FA, con cierre Z e informe X (plan Negocio)",
    ],
    capturas: [{ src: "factura", w: 1000, h: 1414, alt: "Factura A de ejemplo, con CAE y código QR" }],
  },
  {
    id: "stock",
    titulo: "Productos y stock",
    resumen: "Stock por sucursal, mínimos, combos, etiquetas, movimientos e importación desde Excel.",
    nube: "¿Ya tenés tus productos en Excel? *Los importás.*",
    pose: "caja",
    items: [
      "Costo, precio minorista y mayorista, códigos, categoría y marca",
      "Stock separado por sucursal, y el total",
      "Stock mínimo, para saber qué reponer",
      "Combos y etiquetas",
      "Entradas, salidas y ajustes con su motivo",
      "IVA por producto",
      "Importación desde Excel o desde otro sistema",
    ],
  },
  {
    id: "precios",
    titulo: "Precios y descuentos",
    resumen: "Aumento masivo con redondeo, listas por tipo de cliente y promociones por cantidad.",
    nube: "Ponés el porcentaje y *cambio todos los precios juntos.*",
    pose: "compu",
    plan: "Desde el plan Negocio",
    items: [
      "Aumento masivo por porcentaje, con el redondeo que elijas",
      "A todos los productos o solo a los que tildás",
      "Listas de precios calculadas sobre la venta, el mayorista o el costo",
      "Descuentos por cantidad o por cliente que se aplican solos",
      "Lista de precios en PDF, con tu logo",
    ],
    capturas: [{ src: "aumento", w: 960, h: 955, alt: "Ventana de aumento masivo de precios" }],
  },
  {
    id: "cuentas-corrientes",
    titulo: "Clientes y cuentas corrientes",
    resumen: "Fiado con límite, deudores, recibos, resumen de cuenta, links de pago y cheques.",
    nube: "Sabés *quién te debe* y *cuánto*, sin buscar en el cuaderno.",
    pose: "lupa",
    plan: "Desde el plan Emprendedor",
    items: [
      "Ficha de cada cliente con saldo, historial y límite de crédito",
      "Listado de deudores con el total",
      "Cobros con recibo numerado en PDF",
      "Resumen de cuenta para imprimir o mandar",
      "Links de pago de Mercado Pago: cuando pagan, la deuda baja sola",
      "Cartera de cheques con banco, número, fecha e importe (plan Negocio)",
    ],
    capturas: [{ src: "clientes", w: 1200, h: 814, alt: "Lista de clientes con el saldo pendiente de cada uno" }],
  },
  {
    id: "presupuestos",
    titulo: "Presupuestos",
    resumen: "En PDF con tu logo, y con un botón pasan a venta.",
    nube: "¿Te lo aceptaron? *Con un botón* ya es una venta.",
    pose: "festeja",
    plan: "Desde el plan Emprendedor",
    items: [
      "Productos del catálogo o renglones libres",
      "Bonificación por producto y fecha de vencimiento",
      "Numerados por sucursal, sin descontar stock",
      "PDF con tu logo para mandar al cliente",
    ],
    capturas: [{ src: "presupuesto", w: 1000, h: 1414, alt: "Presupuesto de ejemplo en PDF" }],
  },
  {
    id: "compras",
    titulo: "Compras y proveedores",
    resumen: "Órdenes de compra, recepción de mercadería y lo que le debés a cada uno.",
    nube: "Confirmás lo que llegó y *el stock se suma solo.*",
    pose: "caja",
    items: [
      "Órdenes de compra con buscador y lector, en PDF para el proveedor",
      "Recepción total o por partes",
      "Saldo y límite de crédito de cada proveedor",
      "Pagos que se descuentan de la caja que corresponde",
    ],
    capturas: [{ src: "proveedores", w: 1200, h: 830, alt: "Lista de proveedores con su saldo" }],
  },
  {
    id: "reparto",
    titulo: "Pedidos y reparto",
    resumen: "Tablero de pedidos, rutas con paradas y pantalla del repartidor en el celular.",
    nube: "Tu repartidor lleva *todo en el celular.*",
    pose: "senala",
    plan: "Desde el plan Negocio",
    items: [
      "Un paso para cada estado: Nuevos, Confirmados, Preparando, Listos, En camino y Entregados",
      "Rutas con paradas asignadas a cada repartidor",
      "El repartidor entrega, cobra, deja saldo y también puede vender",
      "Si el cliente no estaba, el pedido queda en Sin entregar",
      "Remitos numerados por sucursal",
      "Rendición de lo cobrado en la calle",
    ],
    capturas: [
      { src: "repartidor", w: 760, h: 1520, alt: "Pantalla del repartidor con sus entregas" },
      { src: "cobrar", w: 760, h: 1192, alt: "Confirmación de entrega y cobro en el celular" },
    ],
  },
  {
    id: "caja",
    titulo: "Caja y cierre",
    resumen: "Varias cajas a la vez, por empleado, y cierre con control de diferencias.",
    nube: "Te digo *cuánto tiene que haber* y vos contás.",
    pose: "pulgar",
    items: [
      "Apertura con monto inicial",
      "Varias cajas abiertas, asignadas a cada empleado",
      "Efectivo esperado contra efectivo contado",
      "Suma ventas y cobros, y resta los pagos a proveedores",
      "Cierre por sucursal",
    ],
    capturas: [{ src: "caja", w: 780, h: 1284, alt: "Cierre de caja con diferencia de cero pesos" }],
  },
  {
    id: "reportes",
    titulo: "Reportes",
    resumen: "Comparar períodos, lo más vendido, mejores clientes, horarios y Excel para el contador.",
    nube: "Mirá *qué se vende* y qué quedó parado.",
    pose: "lupa",
    items: [
      "Ventas totales, ticket promedio y medios de pago",
      "Un período contra otro, día por día",
      "Los más vendidos y la mercadería que no se movió",
      "Mejores clientes, los que dejaron de comprar y ventas por empleado",
      "Horarios y días de más movimiento",
      "Libro IVA Ventas, cuentas corrientes y stock valorizado en Excel (plan Negocio)",
    ],
    capturas: [{ src: "reportes", w: 1300, h: 865, alt: "Panel de reportes con ingresos, ventas y medios de pago" }],
  },
  {
    id: "equipo",
    titulo: "Sucursales, usuarios y permisos",
    resumen: "Cada local con su stock y sus cajas; cada empleado, con lo que puede hacer.",
    nube: "Vos decidís *quién puede hacer* cada cosa.",
    pose: "corazon",
    items: [
      "Stock, cajas y ventas separados por sucursal",
      "Empleados con o sin correo, asignados a sus sucursales",
      "Permisos por rol o por persona: descuentos, precios, fiado, caja, costos",
      "Auditoría: quién hizo cada acción importante y cuándo",
    ],
  },
  {
    id: "en-todos-lados",
    titulo: "En la compu y en el celular",
    resumen: "Se instala como una app, con ingreso por Google y mejoras que llegan solas.",
    nube: "Y cuando recién arrancás, *yo te acompaño.*",
    pose: "hola",
    items: [
      "Se adapta al celular, la tablet y la computadora",
      "Se agrega a la pantalla de inicio como una app",
      "Alta en cuatro pasos, según tu rubro",
      "Manual de uso con imágenes, dentro del sistema",
      "Mejoras incluidas, sin instalar nada",
    ],
  },
];
