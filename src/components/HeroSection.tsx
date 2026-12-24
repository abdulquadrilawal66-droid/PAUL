import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, Copy } from 'lucide-react';
import { ASSETS, PAUL_CONFIG } from '../lib/constants';

interface HeroSectionProps {
  ready: boolean;
  onCopyCA: () => void;
  copiedCA: boolean;
}

export function HeroSection({ ready, onCopyCA, copiedCA }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const perspectiveWrapRef = useRef<HTMLDivElement>(null);
  const alienLayerRef = useRef<HTMLDivElement>(null);
  const monitorLayerRef = useRef<HTMLDivElement>(null);
  const glowBorderRef = useRef<HTMLDivElement>(null);
  const leftGlintRef = useRef<HTMLSpanElement>(null);
  const rightGlintRef = useRef<HTMLSpanElement>(null);
  const headlineLine1Ref = useRef<HTMLSpanElement>(null);
  const headlineLine2Ref = useRef<HTMLSpanElement>(null);
  const paulRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const caRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Entrance choreography timed cleanly right after intro exits
  useEffect(() => {
    if (!ready || hasAnimated) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setHasAnimated(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setHasAnimated(true),
      });

      tl.fromTo(
        headlineLine1Ref.current,
        { yPercent: 108, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.56, ease: 'power4.out' }
      )
        .fromTo(
          headlineLine2Ref.current,
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.56, ease: 'power4.out' },
          '-=0.42'
        )
        .fromTo(
          paulRef.current,
          { yPercent: 95, opacity: 0, scale: 0.95 },
          { yPercent: 0, opacity: 1, scale: 1, duration: 0.64, ease: 'power4.out' },
          '-=0.38'
        )
        .fromTo(
          monitorLayerRef.current,
          { scale: 0.94, opacity: 0, clipPath: 'inset(8% 0% 8% 0%)' },
          {
            scale: 1,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.68,
            ease: 'power3.out',
          },
          '-=0.58'
        )
        .fromTo(
          glowBorderRef.current,
          { scale: 0.88, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.45'
        )
        .fromTo(
          '.hero-bracket',
          { scale: 0.4, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power2.out' },
          '-=0.45'
        )
        .fromTo(
          alienLayerRef.current,
          { y: 28, scale: 0.97, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.72, ease: 'power3.out' },
          '-=0.52'
        )
        .fromTo(
          subRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, ease: 'power2.out' },
          '-=0.44'
        )
        .fromTo(
          ctaRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(
          caRef.current,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.36, ease: 'power2.out' },
          '-=0.26'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, hasAnimated]);

  // 2.5D pointer parallax, perspective tilt, and subtle eye-tracking glint (desktop fine pointer only)
  useEffect(() => {
    const stage = sectionRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    const alienX = gsap.quickTo(alienLayerRef.current, 'x', {
      duration: 0.6,
      ease: 'power3.out',
    });
    const alienY = gsap.quickTo(alienLayerRef.current, 'y', {
      duration: 0.6,
      ease: 'power3.out',
    });
    const alienRot = gsap.quickTo(alienLayerRef.current, 'rotation', {
      duration: 0.72,
      ease: 'power3.out',
    });
    const monX = gsap.quickTo(monitorLayerRef.current, 'x', {
      duration: 0.8,
      ease: 'power3.out',
    });
    const monY = gsap.quickTo(monitorLayerRef.current, 'y', {
      duration: 0.8,
      ease: 'power3.out',
    });
    const tiltY = gsap.quickTo(perspectiveWrapRef.current, 'rotationY', {
      duration: 0.75,
      ease: 'power3.out',
    });
    const tiltX = gsap.quickTo(perspectiveWrapRef.current, 'rotationX', {
      duration: 0.75,
      ease: 'power3.out',
    });
    const lGlintX = gsap.quickTo(leftGlintRef.current, 'x', {
      duration: 0.25,
      ease: 'power2.out',
    });
    const lGlintY = gsap.quickTo(leftGlintRef.current, 'y', {
      duration: 0.25,
      ease: 'power2.out',
    });
    const rGlintX = gsap.quickTo(rightGlintRef.current, 'x', {
      duration: 0.25,
      ease: 'power2.out',
    });
    const rGlintY = gsap.quickTo(rightGlintRef.current, 'y', {
      duration: 0.25,
      ease: 'power2.out',
    });

    const handleMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      alienX(nx * 18);
      alienY(ny * 11);
      alienRot(nx * 1.5);
      monX(nx * -9);
      monY(ny * -5);
      tiltY(nx * 4.2);
      tiltX(ny * -3.0);
      lGlintX(nx * 5);
      lGlintY(ny * 4);
      rGlintX(nx * 5);
      rGlintY(ny * 4);
    };

    const handleLeave = () => {
      alienX(0);
      alienY(0);
      alienRot(0);
      monX(0);
      monY(0);
      tiltY(0);
      tiltX(0);
      lGlintX(0);
      lGlintY(0);
      rGlintX(0);
      rGlintY(0);
    };

    stage.addEventListener('pointermove', handleMove, { passive: true });
    stage.addEventListener('pointerleave', handleLeave);

    return () => {
      stage.removeEventListener('pointermove', handleMove);
      stage.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden border-b-2 border-[#0B1221] pt-6 sm:pt-10 lg:pt-6"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-4 min-h-[calc(100svh-76px)] lg:min-h-[700px]">
          {/* Left Column — Editorial Headline & Actions */}
          <div className="lg:col-span-6 pb-4 sm:pb-8 lg:pb-16 lg:self-center z-20">
            <h1 className="flex flex-col items-start">
              <span className="overflow-hidden block pb-[0.06em] pr-[0.12em]">
                <span
                  ref={headlineLine1Ref}
                  className="block font-display-tight font-black uppercase text-[#0B1221] headline-offset-interactive"
                  style={{
                    fontSize: 'clamp(3.35rem, 6.2vw, 5.75rem)',
                  }}
                >
                  An Alien
                </span>
              </span>
              <span className="overflow-hidden block pb-[0.08em] pr-[0.14em] -mt-[0.06em]">
                <span
                  ref={headlineLine2Ref}
                  className="block font-display-tight font-black uppercase text-[#0B1221] headline-offset-interactive whitespace-nowrap"
                  style={{
                    fontSize: 'clamp(3.0rem, 5.65vw, 5.25rem)',
                  }}
                >
                  With a Mission.
                </span>
              </span>
              <span className="overflow-hidden block pt-[0.04em] pb-[0.12em] pr-[0.16em] -mt-[0.06em]">
                <span
                  ref={paulRef}
                  className="block font-display-tight font-black uppercase paul-wordmark-outline leading-[0.84] transition-transform duration-200 hover:-translate-y-1"
                  style={{
                    fontSize: 'clamp(5.4rem, 11.8vw, 10.6rem)',
                  }}
                >
                  {PAUL_CONFIG.ticker}
                </span>
              </span>
            </h1>

            <div ref={subRef} className="mt-4 sm:mt-5">
              <p className="font-sans font-extrabold uppercase tracking-[0.03em] text-[#0B1221] text-lg sm:text-[22px] leading-tight">
                The comeback starts now.
              </p>
              <p className="mt-1.5 font-sans font-medium text-[#4A5466] text-base sm:text-lg leading-snug max-w-md">
                He didn’t come to invade Earth. He came to save it from boring memes.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div
              ref={ctaRef}
              className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <a
                href="#origin"
                className="btn-broadcast-primary px-6 sm:px-7 py-3.5 font-display text-[19px] sm:text-[20px] font-extrabold uppercase tracking-[0.05em] inline-flex items-center justify-center whitespace-nowrap"
              >
                Enter the Mission
              </a>

              <a
                href={PAUL_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-broadcast-secondary px-6 sm:px-7 py-3.5 font-display text-[19px] sm:text-[20px] font-extrabold uppercase tracking-[0.05em] inline-flex items-center justify-center whitespace-nowrap"
              >
                Join the Takeover
              </a>
            </div>

            {/* Official Contract Address Copy Strip */}
            <div ref={caRef} className="mt-6">
              <button
                type="button"
                onClick={onCopyCA}
                className="group inline-flex items-center gap-2 text-left py-1.5 pr-2 cursor-pointer max-w-full"
                aria-label="Copy official contract address"
              >
                <span className="font-sans text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#0B1221] shrink-0">
                  Official CA:
                </span>
                <span className="font-mono text-[11px] sm:text-[12px] text-[#4A5466] group-hover:text-[#0B1221] transition-colors truncate">
                  {PAUL_CONFIG.contractAddress}
                </span>
                <span className="inline-flex items-center gap-1 shrink-0 font-mono text-[11px] font-bold uppercase text-[#0B1221] group-hover:text-[#0A8F0F] transition-colors">
                  {copiedCA ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0A8F0F]" />
                      <span className="text-[#0A8F0F]">Copied</span>
                    </>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Right Column — Layered 2.5D Alien Emerging from Broadcast Monitor */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end items-end self-end w-full">
            <div
              ref={stageRef}
              className="relative w-full max-w-[540px] lg:max-w-[700px] lg:-mr-6 select-none"
              style={{ aspectRatio: '1350 / 1340', perspective: '1100px' }}
            >
              <div
                ref={perspectiveWrapRef}
                className="relative w-full h-full will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Soft radioactive signal aura behind the monitor edge */}
                <div
                  ref={glowBorderRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-2 top-[11%] bottom-[16%] bg-[radial-gradient(circle_at_55%_45%,rgba(18,255,26,0.18),transparent_68%)]"
                />

                {/* Animated green corner framing brackets */}
                <div
                  aria-hidden="true"
                  className="hero-bracket pointer-events-none hidden sm:block absolute top-[8%] left-[4%] w-6 h-6 border-t-2 border-l-2 border-[#12FF1A] z-20"
                />
                <div
                  aria-hidden="true"
                  className="hero-bracket pointer-events-none hidden sm:block absolute top-[8%] right-[2%] w-6 h-6 border-t-2 border-r-2 border-[#12FF1A] z-20"
                />

                {/* Layer 1: Broadcast Monitor PNG + live screen overlays */}
                <div
                  ref={monitorLayerRef}
                  className="absolute inset-0 will-change-transform"
                >
                  <div className="relative w-full h-full overflow-hidden">
                    <img
                      src={ASSETS.monitorFrame}
                      alt="Live broadcast monitor displaying CH. 51 signal interrupt"
                      loading="eager"
                      decoding="sync"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="absolute max-w-none pointer-events-none"
                      style={{
                        width: '189.63%',
                        height: '119.40%',
                        left: '-86.30%',
                        top: '-19.40%',
                      }}
                    />

                    {/* Subtle animated CRT scan beam & rare micro-interference inside glass bounds */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute overflow-hidden rounded-[8px] scanline-overlay"
                      style={{
                        left: '7.48%',
                        top: '11.79%',
                        width: '85.33%',
                        height: '70.00%',
                      }}
                    >
                      <div className="w-full h-16 bg-gradient-to-b from-transparent via-[#12FF1A]/14 to-transparent animate-scan-beam" />
                      <div className="absolute inset-x-0 top-[38%] h-10 bg-gradient-to-r from-transparent via-[#12FF1A]/25 to-transparent mix-blend-screen animate-interference-rare" />
                    </div>

                    {/* Live ON AIR red beacon pulse pinned to the monitor's exact red dot */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute w-[1.9%] h-[1.9%] min-w-[9px] min-h-[9px] rounded-full bg-[#FF2929] -translate-x-1/2 -translate-y-1/2 animate-onair"
                      style={{
                        left: '15.41%',
                        top: '20.90%',
                      }}
                    />
                  </div>
                </div>

                {/* Layer 2: Alien Mascot breaking out of the broadcast screen */}
                <div
                  ref={alienLayerRef}
                  className="absolute inset-0 z-10 will-change-transform pointer-events-none"
                >
                  <div className="relative w-full h-full overflow-hidden animate-alien-float">
                    <img
                      src={ASSETS.alienMascot}
                      alt="$PAUL alien mascot peering out from the broadcast monitor"
                      loading="eager"
                      decoding="sync"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="absolute max-w-none drop-shadow-[0_18px_28px_rgba(8,17,31,0.38)]"
                      style={{
                        width: '189.63%',
                        height: '119.40%',
                        left: '-86.30%',
                        top: '-19.40%',
                      }}
                    />

                    {/* Subtle specular pupil glints that respond gently to desktop cursor */}
                    <span
                      ref={leftGlintRef}
                      aria-hidden="true"
                      className="hidden lg:block pointer-events-none absolute w-[1.15%] h-[1.15%] rounded-full bg-[#D7FFD9]/55 blur-[0.6px] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
                      style={{ left: '33.15%', top: '43.14%' }}
                    />
                    <span
                      ref={rightGlintRef}
                      aria-hidden="true"
                      className="hidden lg:block pointer-events-none absolute w-[1.15%] h-[1.15%] rounded-full bg-[#D7FFD9]/55 blur-[0.6px] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
                      style={{ left: '68.18%', top: '40.85%' }}
                    />
                  </div>
                </div>

                {/* Foreground hairline coordinate hint on large desktop */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex pointer-events-none absolute bottom-3 left-0 items-center gap-2 z-20"
                >
                  <span className="w-1.5 h-1.5 bg-[#12FF1A] border border-[#0B1221]" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0B1221]/75 bg-[#F3F1EA]/90 px-1.5 py-0.5">
                    Signal Lock · {PAUL_CONFIG.channel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
