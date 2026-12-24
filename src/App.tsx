import { useCallback, useState } from 'react';
import { AudioToggle } from './components/AudioToggle';
import { BroadcastHeader } from './components/BroadcastHeader';
import { CommunitySection } from './components/CommunitySection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntroSequence } from './components/IntroSequence';
import { JoinCtaSection } from './components/JoinCtaSection';
import { OriginSection } from './components/OriginSection';
import { SignalModal } from './components/SignalModal';
import { SignalSection } from './components/SignalSection';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [heroReady, setHeroReady] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [modalOpen, setModalOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setHeroReady(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F3F1EA] text-[#0B1221] paper-grain">
      <IntroSequence visible={showIntro} onComplete={handleIntroComplete} />

      <BroadcastHeader />

      <main>
        <HeroSection
          ready={heroReady}
          onVerifyClick={() => setModalOpen(true)}
        />

        <OriginSection />

        <SignalSection />

        <CommunitySection onVerifyClick={() => setModalOpen(true)} />

        <JoinCtaSection onVerifyClick={() => setModalOpen(true)} />
      </main>

      <Footer onVerifyClick={() => setModalOpen(true)} />

      <SignalModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />

      <AudioToggle />
    </div>
  );
}
