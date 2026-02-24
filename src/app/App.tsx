import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { ProcessSection } from "./components/ProcessSection";
import { DifferentiatorsSection } from "./components/DifferentiatorsSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { FAQSection } from "./components/FAQSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { TrustBanner } from "./components/TrustBanner";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Main Content */}
      <main className="pt-20">
        <HeroSection />

        <TrustBanner />

        <section id="servicios">
          <ServicesSection />
        </section>

        <section id="proceso">
          <ProcessSection />
        </section>

        <DifferentiatorsSection />

        <section id="portafolio">
          <PortfolioSection />
        </section>

        <section id="faq">
          <FAQSection />
        </section>

        <ContactSection />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}