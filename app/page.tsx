import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Pilares from "@/components/Pilares";
import Sedes from "@/components/Sedes";
import Servicios from "@/components/Servicios";
import RedesSociales from "@/components/RedesSociales";
import Galeria from "@/components/Galeria";
import CTAReserva from "@/components/CTAReserva";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppFloating from "@/components/WhatsAppFloating";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Pilares />
        <Sedes />
        <Servicios />
        <RedesSociales />
        <Galeria />
        <CTAReserva />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppFloating />
    </>
  );
}
