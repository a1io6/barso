import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ProductGrid } from '../components/ProductGrid';
import { AdvantagesSection } from '../components/AdvantagesSection';
import { PromoBanner } from '../components/PromoBanner';
import { Footer } from '../components/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function Home() {
  return (
    <>
      <Header />
      <main className="page-content">
        <HeroSection />
        <AboutSection />
        <ProductGrid />
        <AdvantagesSection />
        <PromoBanner />
        <Footer />
      </main>
      <WhatsAppButton />
    </>
  );
}
