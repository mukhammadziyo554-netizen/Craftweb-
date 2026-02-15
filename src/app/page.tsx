import Hero from "./components/Hero";
import About from "./components/About";
import Values from "./components/Values";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import HowItWorks from "./components/HowItWorks";
import TrustedClients from "./components/TrustedClients";
import OrderContact from "./components/OrderContact";
import SectionPlaceholder from "./components/SectionPlaceholder";

  return (
    <main className="bg-black text-white font-sans">
      {/* Header will be in layout.tsx */}
      <Hero />
      <About />
      <Values />
      <Services />
      <Portfolio />
      <HowItWorks />
      <TrustedClients />
      <OrderContact />
    </main>
  );
}
