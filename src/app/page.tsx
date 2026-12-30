import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroFronti from "./components/home/HeroFronti";
import DiaConFronti from "./components/home/DiaConFronti";
import Comprobantes from "./components/home/Comprobantes";
import Videos from "./components/home/Videos";
import TodoLoQueHace from "./components/home/TodoLoQueHace";
import Cierre from "./components/home/Cierre";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroFronti />
        <DiaConFronti />
        <Comprobantes />
        <Videos />
        <TodoLoQueHace />
        <Cierre />
      </main>
      <Footer />
    </>
  );
}
