import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import PricingCards from "../components/pricing/PricingCards";
import ComparisonTable from "../components/pricing/ComparisonTable";
import FAQ from "../components/pricing/FAQ";
import Cierre from "../components/home/Cierre";

export const metadata: Metadata = {
  title: "Precios - Frontstock",
  description: "Planes de Frontstock en pesos: Gratuito, Emprendedor, Negocio y Empresarial. Sin contrato, pago mensual con Mercado Pago.",
};

export default function Precios() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Un plan para cada etapa del negocio"
          lead="Precios en pesos, por mes y sin contrato. Los primeros 7 días usás todo, gratis y sin tarjeta."
          nube="¿No sabés cuál elegir? *Probá primero* y después vemos."
          anim="hola"
        />

        <section className="bg-claro py-16 text-noche md:py-20">
          <div className="container mx-auto px-6">
            <PricingCards />
            <p className="mt-6 text-center text-sm font-semibold text-noche/80">
              Precios finales por mes, en pesos argentinos. ¿Más de una sucursal? Lo armamos a medida.
            </p>

            <div className="mt-20">
              <ComparisonTable />
            </div>
          </div>
        </section>

        <section className="bg-white py-20 text-noche md:py-28">
          <div className="container mx-auto px-6">
            <FAQ />
          </div>
        </section>

        <Cierre />
      </main>
      <Footer />
    </>
  );
}
