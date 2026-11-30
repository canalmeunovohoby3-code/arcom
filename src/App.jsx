import Header from './components/Header';
import Hero from './components/Hero';
import Kcal360 from './components/Kcal360';
import BrandsSection from './components/BrandsSection';
import ServicesSection from './components/ServicesSection';
import TechnicalAssistance from './components/TechnicalAssistance';
import EngineeringSection from './components/EngineeringSection';
import GallerySection from './components/GallerySection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { useScrollAnimations } from './hooks/useReveal';

export default function App() {
  useScrollAnimations();

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo">
        <Hero />
        <Kcal360 />
        <BrandsSection />
        <ServicesSection />
        <TechnicalAssistance />
        <EngineeringSection />
        <GallerySection />
        <FinalCTA />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
