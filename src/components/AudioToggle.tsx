import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { PaulAudioEngine } from '../lib/paulAudio';
import { AnimatedWaveform } from './BroadcastMark';

const BAR_HEIGHTS = [40, 88, 56, 100, 64];

export function AudioToggle() {
  const engineRef = useRef<PaulAudioEngine | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const engine = new PaulAudioEngine();
    engineRef.current = engine;

    const handleVisibility = () => {
      if (document.hidden && engine.isPlaying()) {
        engine.stop();
        setPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      engine.dispose();
    };
  }, []);

  const handleToggle = async () => {
    if (!engineRef.current) return;
    const next = await engineRef.current.toggle();
    setPlaying(next);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={playing}
      aria-label={playing ? 'Mute $PAUL broadcast audio' : 'Play $PAUL broadcast audio'}
      className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2.5 px-3.5 py-2.5 border-2 cursor-pointer transition-all duration-150 active:translate-y-0.5 whitespace-nowrap ${
        playing
          ? 'bg-[#08111F] text-[#12FF1A] border-[#12FF1A] shadow-[4px_4px_0_#0B1221]'
          : 'bg-[#F3F1EA] text-[#0B1221] border-[#0B1221] shadow-[4px_4px_0_#0B1221] hover:bg-[#12FF1A]'
      }`}
    >
      {playing ? (
        <Volume2 className="w-4 h-4 shrink-0" />
      ) : (
        <VolumeX className="w-4 h-4 shrink-0" />
      )}
      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
        {playing ? 'On Air Audio' : 'Play Audio'}
      </span>
      <AnimatedWaveform
        bars={BAR_HEIGHTS}
        active={playing}
        color={playing ? '#12FF1A' : '#0B1221'}
        className="w-6 h-3.5 shrink-0"
      />
    </button>
  );
}
