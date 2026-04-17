import Hero from "@/components/Hero";
import Services from "@/components/Services";
import BannerCarousel from "@/components/BannerCarousel";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Whatsapp from "@/components/Whatsapp";

export default function Home() {
  return (
    <>
      <div id="inicio"><Hero /></div>
      <div id="servicios"><Services /></div>
      <BannerCarousel />
      <div id="contacto"><Contact /></div>
      <Footer />
      <Whatsapp />
    </>
  );
}