import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { Architecture3DScene } from './components/Architecture3DScene';
import { CapabilitiesSection } from './components/CapabilitiesSection';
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
      <div className="min-h-screen bg-white text-[#0b1528] selection:bg-blue-700 selection:text-white">
        <Header onNavigateContact={handleNavigateContact} />
        <main>
          <HeroSection onNavigateContact={handleNavigateContact} />
          <Architecture3DScene />
          <VenturesSection
            activeLens="overview"
            onInquireAboutVenture={handleInquireAboutVenture}
          />
          <CapabilitiesSection activeLens="overview" />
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
