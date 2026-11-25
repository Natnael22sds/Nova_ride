import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AirportSection from "../components/AirportSection";
import FareLookup from "../components/FareLookup";
import VehicleCards from "../components/VehicleCards";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { ui } from "../components/ui";

// scroll-mt-16 matches the 64px sticky navbar, so no scroll offset hacks are needed.
const anchor = "scroll-mt-16";

export default function Home() {
  return (
    <div className={ui.font}>
      <Navbar />

      <main>
        <section id="home" className={anchor}>
          <Hero />
        </section>

        <section id="airport" className={anchor}>
          <AirportSection />
          <div className={`${ui.container} pb-16 sm:pb-20`}>
            <FareLookup />
          </div>
        </section>

        <section id="vehicles" className={anchor}>
          <VehicleCards />
        </section>

        <section id="how-it-works" className={anchor}>
          <HowItWorks />
        </section>

        <section id="why-us" className={anchor}>
          <Features />
        </section>
      </main>

      <section id="contact" className={anchor}>
        <Footer />
      </section>

      <WhatsAppButton />
    </div>
  );
}