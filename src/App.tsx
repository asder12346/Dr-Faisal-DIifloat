import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  MediaContactSection,
  type InquiryIntent,
} from './components/MediaContactSection';
import { MilestonesSection } from './components/MilestonesSection';
import { ResearchSection } from './components/ResearchSection';
import { VenturesSection } from './components/VenturesSection';

export default function App() {
  const [routedIntent, setRoutedIntent] = useState<InquiryIntent | undefined>(undefined);
  const [routedSubject, setRoutedSubject] = useState<string | undefined>(undefined);

  const handleNavigateContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireAboutVenture = (ventureName: string) => {
    setRoutedIntent('partnership');
    setRoutedSubject(`Venture Inquiry: ${ventureName}`);
    handleNavigateContact();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0b1528] selection:bg-blue-600 selection:text-white">
        <CustomCursor />
        <Header onNavigateContact={handleNavigateContact} />
        <main>
          <HeroSection onNavigateContact={handleNavigateContact} />
          <VenturesSection onInquireAboutVenture={handleInquireAboutVenture} />
          <CapabilitiesSection />
          <ResearchSection />
          <MilestonesSection />
          <MediaContactSection
            externalIntent={routedIntent}
            externalSubject={routedSubject}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
