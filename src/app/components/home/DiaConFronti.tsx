"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import Nube from "../fronti/Nube";
import { FrontiAnimado, type FrontiAnim } from "../fronti/Fronti";

/**
 * Un día en el negocio, hora por hora, con Fronti mostrando cada parte.
 * Las pantallas son capturas reales del sistema con datos de ejemplo.
 */
function Captura({ src, w, h, alt, className, sizes }: { src: string; w: number; h: number; alt: string; className?: string; sizes: string }) {
  return (
    <Image
      src={`/images/sistema/${src}.webp`}
      width={w}
      height={h}
      alt={alt}
      sizes={sizes}
      className={cn("rounded-2xl bg-white shadow-[0_30px_60px_-24px_rgba(0,16,77,0.45)]", className)}
    />
  );
}

const Cuaderno = () => (
  <div
    aria-hidden
    className="w-full -rotate-3 rounded-lg bg-white bg-[linear-gradient(transparent_calc(100%-1.5px),#c5dcf5_0)] bg-[length:100%_2.35rem] px-5 pb-5 pt-2 font-mano text-[1.7rem] font-bold leading-[2.35rem] text-[#1f3fae] shadow-[0_24px_48px_-20px_rgba(0,16,77,0.45)]"
  >
    <p className="text-[#c4203b]">Fiado</p>
    {[
      ["Kiosco El Sol", "18.600"],
      ["La Esquina", "86.400"],
      ["Don Luis", "31.200"],
    ].map(([n, v]) => (
      <p key={n} className={cn("flex justify-between", n === "La Esquina" && "line-through decoration-2")}>
        <span>{n}</span>
        <span>{v}</span>
      </p>
    ))}
    <p className="text-[#c4203b]">¿esto ya lo pagó?</p>
  </div>
);

type Momento = {
  hora: string;
  corto: string;
  titulo: string;
  texto: string;
  puntos: string[];
  nube: string;
  anim: FrontiAnim;
  fondo: string;
  loma: string;
  /** Fronti a la izquierda de la pantalla señala a la derecha, y al revés. */
  lado: "izq" | "der";
  /** Cuánto se sube Fronti sobre la pantalla en escritorio. */
  sube?: string;
  pantalla: ReactNode;
};

const MOMENTOS: Momento[] = [
  {
    hora: "08:30",
    corto: "Vendés",
    titulo: "Abrís la caja y ya estás vendiendo",
    texto: "Buscás el producto por nombre, por código o con el lector. Cobrás y la factura sale en el mismo paso.",
    puntos: [
      "Efectivo, tarjeta, transferencia, QR de Mercado Pago, Payway o pago mixto",
      "Factura A, B o C autorizada por ARCA, con CAE y QR",
      "El stock se descuenta solo",
    ],
    nube: "Cargás la venta *una sola vez.* Del stock y la caja *me ocupo yo.*",
    anim: "der",
    fondo: "#dbe6ff",
    loma: "#c3d6ff",
    lado: "izq",
    pantalla: <Captura src="venta" w={1800} h={1373} alt="Punto de venta de Frontstock con cuatro productos en el carrito y el botón Cobrar" sizes="(min-width:1024px) 640px, 92vw" />,
  },
  {
    hora: "11:00",
    corto: "Comprás",
    titulo: "Llega el proveedor",
    texto: "Armás la orden de compra desde el sistema. Cuando recibís la mercadería, confirmás las cantidades y listo.",
    puntos: [
      "Podés recibir una parte y dejar el resto pendiente",
      "Ves cuánto le debés a cada proveedor",
      "Mínimos por producto, para saber qué reponer",
    ],
    nube: "Cuando llega la mercadería, ¡el *stock se suma solo!*",
    anim: "izq",
    sube: "lg:-mt-16",
    fondo: "#c8f0ff",
    loma: "#a5e3f9",
    lado: "der",
    pantalla: (
      <div className="relative pb-24 sm:pb-28">
        <Captura src="recibir" w={920} h={1608} alt="Recepción de una orden de compra con las cantidades de cada producto" sizes="(min-width:1024px) 340px, 60vw" className="w-[52%] sm:w-[46%]" />
        <Captura src="proveedores" w={1200} h={830} alt="Lista de proveedores con el saldo que se le debe a cada uno" sizes="(min-width:1024px) 420px, 70vw" className="absolute bottom-0 right-0 w-[70%] sm:w-[66%]" />
      </div>
    ),
  },
  {
    hora: "12:40",
    corto: "Fiás",
    titulo: "“¿Me lo anotás?”",
    texto: "Vendés a cuenta corriente y el saldo queda en la ficha del cliente. El cuaderno, al cajón.",
    puntos: [
      "Límite de crédito para cada cliente",
      "Todos los deudores juntos, con el total sumado",
      "Recibo de cada cobro y resumen de cuenta en PDF",
    ],
    nube: "De cada cliente ves *lo que te debe* y *hasta cuánto le fiás.*",
    anim: "der",
    fondo: "#e3daff",
    loma: "#d0c2ff",
    lado: "izq",
    pantalla: (
      <div className="relative pt-32 sm:pt-40">
        <div className="absolute left-0 top-0 w-[62%]">
          <Cuaderno />
        </div>
        <Captura src="cuenta" w={960} h={1044} alt="Cuenta corriente de un cliente con sus cargos, sus pagos y el saldo pendiente" sizes="(min-width:1024px) 440px, 78vw" className="relative ml-auto w-[76%]" />
      </div>
    ),
  },
  {
    hora: "15:00",
    corto: "Ajustás precios",
    titulo: "¿Otra vez subió todo?",
    texto: "Ponés el porcentaje, elegís el redondeo y cambiás todos los precios juntos. O tildás solo los que aumentaron.",
    puntos: [
      "Listas para revendedores o mayoristas, que se calculan solas",
      "Descuentos por cantidad que se aplican al vender",
      "La lista en PDF, con tu logo, para mandar por WhatsApp",
    ],
    nube: "Cambiar los precios *de a uno* no va más.",
    anim: "izq",
    sube: "-mt-2 lg:-mt-6",
    fondo: "#fff0b3",
    loma: "#ffe384",
    lado: "der",
    pantalla: (
      <div className="relative pb-20">
        <Captura src="aumento" w={960} h={955} alt="Ventana de aumento masivo de precios: 12 por ciento con redondeo a 50 pesos" sizes="(min-width:1024px) 480px, 84vw" className="w-[84%]" />
        <div className="absolute bottom-0 right-0 w-[72%] rounded-2xl bg-white p-5 shadow-[0_24px_48px_-20px_rgba(0,16,77,0.45)]">
          <p className="text-sm font-semibold text-noche/70">Con un 12 % y redondeo a $50</p>
          {[
            ["Yerba mate 1 kg", "$4.200", "$4.700"],
            ["Café molido 500 g", "$8.900", "$9.950"],
          ].map(([p, a, b]) => (
            <p key={p} className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 text-[15px] font-bold text-noche">
              {p}
              <span>
                <s className="mr-2 font-medium text-noche/60">{a}</s>
                <span className="text-azul">{b}</span>
              </span>
            </p>
          ))}
        </div>
      </div>
    ),
  },
  {
    hora: "17:00",
    corto: "Repartís",
    titulo: "Sale el reparto",
    texto: "Los pedidos van paso a paso, de Nuevo a Entregado. El repartidor los ve en su celular y cobra en la puerta.",
    puntos: [
      "Rutas con los pedidos de cada repartidor",
      "Cobra todo, una parte o deja saldo",
      "Al volver, sabés cuánta plata tiene que rendir",
    ],
    nube: "El repartidor *los ve en su celular* y *cobra ahí mismo.*",
    anim: "der",
    fondo: "#c9f3dc",
    loma: "#a9e8c6",
    lado: "izq",
    pantalla: (
      <div className="relative pb-6">
        <div className="overflow-hidden rounded-2xl bg-white p-3 shadow-[0_30px_60px_-24px_rgba(0,16,77,0.45)]">
          <Image src="/images/sistema/pedidos.webp" width={2400} height={573} alt="Tablero de pedidos con las columnas Nuevos, Confirmados, Preparando, Listos y En camino" sizes="1700px" className="tablero w-[1600px] max-w-none" />
        </div>
        <div className="relative -mt-[34%] ml-auto mr-[4%] w-[42%] max-w-[220px] overflow-hidden rounded-[2rem] border-[7px] border-noche bg-white shadow-[0_30px_60px_-20px_rgba(0,16,77,0.6)]">
          <Image src="/images/sistema/repartidor.webp" width={760} height={1520} alt="Pantalla del repartidor en el celular, con el botón Entregar y cobrar" sizes="250px" />
        </div>
      </div>
    ),
  },
  {
    hora: "20:00",
    corto: "Cerrás",
    titulo: "Cerrás la caja y las cuentas cierran",
    texto: "El sistema te dice cuánto tiene que haber. Contás la plata, la cargás y ves si hay diferencia.",
    puntos: [
      "Reportes de ventas, productos, clientes y horarios",
      "Libro IVA Ventas y stock valorizado en Excel, para el contador",
      "Todo por sucursal o con las sucursales juntas",
    ],
    nube: "¿Qué se vendió más? *Miralo acá,* sin sacar cuentas.",
    anim: "izq",
    fondo: "#ffdfb0",
    loma: "#ffcd85",
    lado: "der",
    pantalla: (
      <div className="relative pb-10">
        <Captura src="vendidos" w={1300} h={821} alt="Reporte con los diez productos más vendidos" sizes="(min-width:1024px) 560px, 90vw" className="ml-auto w-[80%]" />
        <Captura src="caja" w={780} h={1284} alt="Cierre de caja con el efectivo esperado, el contado y una diferencia de cero pesos" sizes="260px" className="relative -mt-[36%] w-[38%]" />
      </div>
    ),
  },
];

const idDe = (hora: string) => `h${hora.replace(":", "")}`;

function Lomas({ color, tenue }: { color: string; tenue?: boolean }) {
  const circulo = tenue ? "bg-white/[0.05]" : "bg-white/25";
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className={`absolute -left-28 top-16 h-80 w-80 rounded-full ${circulo}`} />
      <div className={`absolute right-[6%] top-10 h-44 w-44 rounded-full ${circulo}`} />
      <div className={`absolute left-[44%] top-[38%] h-64 w-64 rounded-full ${circulo}`} />
      <div className="absolute -left-[15%] bottom-0 h-44 w-[130%] rounded-t-[50%]" style={{ background: color }} />
    </div>
  );
}

export default function DiaConFronti() {
  const [activa, setActiva] = useState(MOMENTOS[0].hora);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActiva((e.target as HTMLElement).dataset.hora ?? "")),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("[data-hora]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div id="un-dia" className="overflow-x-clip">
      {/* La cinta de Fronti, cruzando de lado a lado */}
      <div className="relative z-20 h-0">
        <h2 className="absolute -left-4 -right-4 top-0 -translate-y-1/2 -rotate-[1.6deg] bg-celeste py-4 text-center text-[5.4vw] font-extrabold tracking-[-0.03em] text-noche shadow-[0_18px_40px_-18px_rgba(0,16,77,0.6)] sm:text-4xl md:py-5">
          Un día en tu negocio, con Fronti
        </h2>
      </div>

      <div className="relative">
        <nav aria-label="Momentos del día" className="pointer-events-none absolute inset-x-0 bottom-0 top-14 z-30">
          <ol className="pointer-events-auto sticky top-[76px] mx-auto flex h-11 w-fit max-w-[calc(100vw-1.5rem)] items-center gap-0.5 overflow-x-auto rounded-full bg-noche p-1 shadow-[0_16px_36px_-14px_rgba(0,16,77,0.7)] [scrollbar-width:none] md:top-[84px]">
            {MOMENTOS.map((m) => (
              <li key={m.hora}>
                <a
                  href={`#${idDe(m.hora)}`}
                  aria-current={activa === m.hora ? "true" : undefined}
                  className={cn(
                    "flex h-9 items-center gap-2 whitespace-nowrap rounded-full px-2 text-[13px] font-bold tabular-nums transition-colors sm:px-3.5 sm:text-sm",
                    activa === m.hora ? "bg-celeste text-noche" : "text-white/80 hover:text-white"
                  )}
                >
                  {m.hora}
                  <span className={cn("hidden font-semibold", activa === m.hora ? "lg:inline" : "xl:inline")}>{m.corto}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {MOMENTOS.map((m) => (
          <section
            key={m.hora}
            id={idDe(m.hora)}
            data-hora={m.hora}
            className="relative isolate scroll-mt-0 overflow-hidden text-noche"
            style={{ background: m.fondo }}
          >
            <Lomas color={m.loma} />
            <div
              className={cn(
                "container mx-auto grid gap-x-12 gap-y-10 px-6 pb-12 pt-36 lg:items-center lg:pb-14 lg:pt-40",
                m.lado === "izq" ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]" : "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
              )}
            >
              <div className={cn("flex flex-col", m.lado === "der" && "lg:order-2")}>
                <p className="text-[clamp(3.25rem,8vw,6rem)] font-extrabold leading-none tracking-[-0.05em] tabular-nums">{m.hora}</p>
                <h3 className="mt-3 text-balance text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] md:text-[2.6rem]">{m.titulo}</h3>
                <p className="mt-4 max-w-lg text-lg font-medium leading-relaxed text-noche/85">{m.texto}</p>
                <ul className="mt-5 max-w-lg space-y-2 text-[15px] font-semibold leading-snug">
                  {m.puntos.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.45em] h-2 w-2 shrink-0 rounded-[2px] bg-azul" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={cn("relative flex min-w-0 flex-col", m.lado === "der" && "lg:order-1")}>
                <div className={cn("w-full", m.lado === "izq" ? "lg:pl-[16%]" : "lg:pr-[16%]")}>{m.pantalla}</div>
                {/* Fronti, parado en la loma, con su nube al lado */}
                <div
                  className={cn(
                    "relative z-10 -mt-10 flex items-center",
                    m.sube ?? "lg:-mt-32",
                    m.lado === "izq" ? "lg:-ml-16" : "flex-row-reverse lg:-mr-16"
                  )}
                >
                  <FrontiAnimado anim={m.anim} className="-mx-3 w-[210px] shrink-0 sm:w-[270px] lg:w-[310px]" />
                  <Nube texto={m.nube} punta={m.lado === "izq" ? "izquierda" : "derecha"} className="max-w-[17rem] sm:text-lg" />
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* 20:30: el mate */}
      <section className="relative isolate overflow-hidden bg-noche text-white">
        <Lomas color="#001a75" tenue />
        <div className="container mx-auto grid items-end gap-8 px-6 pt-24 md:grid-cols-2 lg:pt-28">
          <div className="self-center md:pb-24">
            <p className="text-[clamp(3.25rem,8vw,6rem)] font-extrabold leading-none tracking-[-0.05em] text-celeste">20:30</p>
            <h3 className="mt-3 text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] md:text-6xl">Y te vas a casa.</h3>
            <p className="mt-4 text-sm font-medium text-white/75">Las pantallas muestran datos de ejemplo.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[460px] pb-4">
            <Nube texto="Yo ordeno todo, ¡y vos te tomás *un mate!*" className="mx-auto -mb-1 max-w-[17rem] text-center sm:text-xl" />
            <FrontiAnimado anim="mate" />
          </div>
        </div>
      </section>
    </div>
  );
}
