import { useCallback, useEffect, useState } from 'react';
import { AudioToggle } from './components/AudioToggle';
import { BroadcastHeader } from './components/BroadcastHeader';
import { CommunitySection } from './components/CommunitySection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntroSequence } from './components/IntroSequence';
import { JoinCtaSection } from './components/JoinCtaSection';
import { MarketSignalSection } from './components/MarketSignalSection';
import { OriginSection } from './components/OriginSection';
import { SignalModal } from './components/SignalModal';
import { SignalSection } from './components/SignalSection';
import { PAUL_CONFIG } from './lib/constants';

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
  const [copiedCA, setCopiedCA] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setHeroReady(true);
  }, []);

  const handleCopyCA = useCallback(async () => {
    const text = PAUL_CONFIG.contractAddress;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore clipboard fallback error
      }
      document.body.removeChild(textarea);
    }
    setCopiedCA(true);
  }, []);

  useEffect(() => {
    if (!copiedCA) return;
    const timer = window.setTimeout(() => setCopiedCA(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedCA]);

  return (
    <div className="min-h-screen bg-[#F3F1EA] text-[#0B1221] paper-grain">
      <IntroSequence visible={showIntro} onComplete={handleIntroComplete} />

      <BroadcastHeader />

      <main>
        <HeroSection
          ready={heroReady}
          onCopyCA={handleCopyCA}
          copiedCA={copiedCA}
        />

        <OriginSection />

        <SignalSection />

        <MarketSignalSection />

        <CommunitySection
          onVerifyClick={() => setModalOpen(true)}
          onCopyCA={handleCopyCA}
          copiedCA={copiedCA}
        />

        <JoinCtaSection onVerifyClick={() => setModalOpen(true)} />
      </main>

      <Footer
        onCopyCA={handleCopyCA}
        copiedCA={copiedCA}
      />

      <SignalModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCopyCA={handleCopyCA}
        copiedCA={copiedCA}
      />

      <AudioToggle />

      {/* Copy CA confirmation toast (bottom-left so it never overlaps AudioToggle) */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-50 transition-all duration-200 ${
          copiedCA
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <div className="px-4 py-2.5 bg-[#08111F] text-[#12FF1A] border-2 border-[#12FF1A] shadow-[4px_4px_0_#0B1221] font-mono text-xs font-bold uppercase tracking-[0.14em]">
          Official CA copied to clipboard
        </div>
      </div>
    </div>
  );
}
