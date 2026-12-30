import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import FeatureCatalog from "../components/features/FeatureCatalog";
import Cierre from "../components/home/Cierre";

export const metadata: Metadata = {
  title: "Características - Frontstock",
  description:
    "Punto de venta, factura electrónica, stock, precios, cuentas corrientes, pedidos, reparto, caja y reportes: todo lo que hace Frontstock.",
};

export default function Caracteristicas() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Todo lo que hace Frontstock"
          lead="Sección por sección, con las pantallas del sistema y datos de ejemplo."
          nube="Vení, te muestro *cada parte.*"
          anim="izq"
        />
        <FeatureCatalog />
        <Cierre />
      </main>
      <Footer />
    </>
  );
}
