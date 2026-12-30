import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import ContactForm from "../components/contact/ContactForm";
import ContactInfo from "../components/contact/ContactInfo";

export const metadata: Metadata = {
  title: "Contacto - Frontstock",
  description: "Escribinos por WhatsApp, email o el formulario. Te ayudamos a elegir el plan y a empezar con Frontstock.",
};

export default function Contacto() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Hablemos de tu negocio"
          lead="Contanos cómo trabajás y te decimos qué plan te conviene, o resolvemos tu duda."
          nube="Dejanos tu mensaje y *te respondemos.*"
          anim="hola"
        />
        <section className="bg-claro py-16 text-noche md:py-24">
          <div className="container mx-auto grid grid-cols-1 gap-14 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <ContactInfo />
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
