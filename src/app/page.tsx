import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/home/Hero";
import Features from "./components/home/Features";
import Benefits from "./components/home/Benefits";
import CTA from "./components/home/CTA";

import AppSection from "./components/home/AppSection";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Features />
      <Benefits />
      <AppSection />
      <CTA />
      <Footer />
    </>
  );
}
