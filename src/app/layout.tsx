import type { Metadata } from "next";
import { Caveat, Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import DemoModal from "./components/DemoModal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Frontstock - Sistema de Gestión Comercial",
  description:
    "Ventas, stock, clientes, pedidos y facturas en un solo sistema. Fronti te muestra cómo funciona. Probalo 7 días gratis, sin tarjeta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body
        className={`${inter.variable} ${montserrat.variable} ${caveat.variable} font-sans antialiased`}
      >
        <Providers>
          {children}
          <DemoModal />
        </Providers>
      </body>
    </html>
  );
}
