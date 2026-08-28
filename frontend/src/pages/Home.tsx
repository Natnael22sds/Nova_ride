import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AirportSection from "../components/AirportSection";
import VehicleCards from "../components/VehicleCards";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";


export default function Home(){

return (

<>
  <Navbar />

  <section id="home">
    <Hero />
  </section>

  <section id="airport">
    <AirportSection />
  </section>

  <section id="vehicles">
    <VehicleCards />
  </section>

  <section id="how-it-works">
    <HowItWorks />
  </section>

  <section id="services">
    <Features />
  </section>

  <section id="contact">
    <Footer />
  </section>
  <WhatsAppButton />
</>

);

}