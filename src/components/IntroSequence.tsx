import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CrosshairMark } from './BroadcastMark';
import { AlienPortrait } from './AlienPortrait';

interface IntroSequenceProps {
  visible: boolean;
  onComplete: () => void;
}

export function IntroSequence({ visible, onComplete }: IntroSequenceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const crosshairRef = useRef<HTMLDivElement>(null);
  const signalLineRef = useRef<HTMLDivElement>(null);
  const alienWrapRef = useRef<HTMLDivElement>(null);
  const disturbanceRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    tlRef.current?.kill();
    onComplete();
  };

  useEffect(() => {
    if (!visible) return;
    completedRef.current = false;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      finish();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finish,
      });
      tlRef.current = tl;

      // Step 1-2: Crosshair locks in on warm paper canvas
      tl.fromTo(
        crosshairRef.current,
        { scale: 0.55, opacity: 0, rotate: -20 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.28, ease: 'power3.out' }
      )
        // Step 3: Thin radioactive green signal line sweeps across
        .fromTo(
          signalLineRef.current,
          { scaleX: 0, opacity: 1 },
          { scaleX: 1, opacity: 1, duration: 0.34, ease: 'power2.inOut' },
          '-=0.1'
        )
        // Step 4: Brief subtle signal disturbance flash
        .fromTo(
          disturbanceRef.current,
          { opacity: 0, x: -10 },
          {
            opacity: 0.9,
            x: 8,
            duration: 0.06,
            yoyo: true,
            repeat: 2,
            ease: 'steps(2)',
          }
        )
        // Step 5a: Alien eyes slit reveal first (exact eye Y band ~35%..49% of cropped AlienPortrait)
        .fromTo(
          alienWrapRef.current,
          {
            opacity: 1,
            scale: 1.08,
            clipPath: 'inset(35% 0% 51% 0%)',
          },
          {
            clipPath: 'inset(33% 0% 49% 0%)',
            scale: 1.04,
            duration: 0.24,
            ease: 'power2.out',
          },
          '-=0.05'
        )
        .to(signalLineRef.current, { opacity: 0.25, duration: 0.16 }, '<')
        // Step 5b: Masked reveal opens to full face
        .to(alienWrapRef.current, {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 0.36,
          ease: 'power3.inOut',
        })
        // Step 6: INCOMING TRANSMISSION label appears briefly
        .fromTo(
          labelRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' },
          '-=0.18'
        )
        // Short playful beat
        .to({}, { duration: 0.28 })
        // Step 7: Quick broadcast interference wipe to reveal hero
        .to(alienWrapRef.current, {
          x: -14,
          opacity: 0.85,
          duration: 0.06,
          ease: 'steps(1)',
        })
        .to(rootRef.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          opacity: 0,
          duration: 0.34,
          ease: 'power3.inOut',
        });
    }, rootRef);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="Incoming broadcast introduction"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F3F1EA] overflow-hidden"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      {/* Subtle corner registration marks */}
      <div className="absolute top-5 left-5 w-6 h-6 border-t-2 border-l-2 border-[#0B1221]/50 pointer-events-none" />
      <div className="absolute bottom-5 left-5 w-6 h-6 border-b-2 border-l-2 border-[#0B1221]/50 pointer-events-none" />
      <div className="absolute bottom-5 right-5 w-6 h-6 border-b-2 border-r-2 border-[#0B1221]/50 pointer-events-none" />

      {/* Skip control (immediately accessible) */}
      <button
        type="button"
        onClick={finish}
        className="absolute top-5 right-5 z-20 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider bg-[#F3F1EA] text-[#0B1221] border-2 border-[#0B1221] shadow-[3px_3px_0_#0B1221] hover:bg-[#12FF1A] transition-colors cursor-pointer whitespace-nowrap"
      >
        Skip Intro
      </button>

      {/* Horizontal disturbance stripe */}
      <div
        ref={disturbanceRef}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-24 opacity-0 broadcast-stripes-green mix-blend-multiply"
        style={{ opacity: 0 }}
        aria-hidden="true"
      />

      {/* Full-width thin green signal line */}
      <div
        ref={signalLineRef}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#12FF1A] origin-left z-10 shadow-[0_0_16px_#12FF1A]"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />

      {/* Center crosshair */}
      <div
        ref={crosshairRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#0B1221] opacity-0 pointer-events-none"
        aria-hidden="true"
      >
        <CrosshairMark className="w-16 h-16 md:w-20 md:h-20" />
      </div>

      {/* Alien face masked reveal */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6">
        <div
          ref={alienWrapRef}
          className="relative w-52 sm:w-64 md:w-72 opacity-0"
          style={{ clipPath: 'inset(35% 0% 51% 0%)' }}
        >
          <div className="relative bg-[#08111F] border-2 border-[#0B1221] shadow-[6px_6px_0_#12FF1A] overflow-hidden scanline-overlay">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(18,255,26,0.16),transparent_65%)]" />
            <AlienPortrait
              priority
              className="w-full"
              alt="$PAUL incoming transmission"
            />
          </div>
        </div>

        <div
          ref={labelRef}
          className="mt-6 flex items-center gap-3 opacity-0"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF2929] animate-onair" />
          <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#0B1221]">
            Incoming Transmission
          </span>
        </div>
      </div>

      {/* Bottom broadcast sweep bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[#0B1221]/10"
      >
        <div
          className="h-full bg-[#12FF1A] origin-left"
          style={{
            animation: 'introProgress 1.75s cubic-bezier(0.22, 1, 0.36, 1) forwards',
          }}
        />
      </div>
    </div>
  );
}
