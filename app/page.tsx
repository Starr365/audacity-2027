import { AboutSection } from '@/components/landing/AboutSection';
import { CitiesTourSection } from '@/components/landing/CitiesTourSection';
import { CountdownSection } from '@/components/landing/CountdownSection';
import { FaqSection } from '@/components/landing/FaqSection';
import { Footer } from '@/components/landing/Footer';
import { GallerySection } from '@/components/landing/GallerySection';
import { HeroSection } from '@/components/landing/HeroSection';
import { IntroCurtain } from '@/components/landing/IntroCurtain';
import { LastYearSection } from '@/components/landing/LastYearSection';
import { MarqueeBand } from '@/components/landing/MarqueeBand';
import { Navbar } from '@/components/landing/Navbar';
import { SponsorsSection } from '@/components/landing/SponsorsSection';
import { TicketsSection } from '@/components/landing/TicketsSection';
import { MARQUEE_PRIMARY, MARQUEE_SECONDARY } from '@/data/conference';

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      <IntroCurtain />
      <Navbar />

      <HeroSection />
      <MarqueeBand text={MARQUEE_PRIMARY} />

      <CountdownSection />
      <AboutSection />
      <LastYearSection />

      <MarqueeBand text={MARQUEE_SECONDARY} variant="reverse" />

      <TicketsSection />
      <GallerySection />
      <SponsorsSection />
      <FaqSection />
      <CitiesTourSection />

      <Footer />
    </main>
  );
}
