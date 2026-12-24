import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSETS, SIGNAL_CHANNELS } from '../lib/constants';
import { AnimatedWaveform, CrosshairMark } from './BroadcastMark';

gsap.registerPlugin(ScrollTrigger);

export function SignalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const monitorRef = useRef<HTMLDivElement>(null);
  const alienRef = useRef<HTMLDivElement>(null);
  const [channelIdx, setChannelIdx] = useState(0);
  const [switching, setSwitching] = useState(false);

  const current = SIGNAL_CHANNELS[channelIdx];

  const handleTune = (idx: number) => {
    if (idx === channelIdx) return;
    setSwitching(true);
    setChannelIdx(idx);
    window.setTimeout(() => setSwitching(false), 280);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        monitorRef.current,
        { scale: 0.95, opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' },
        {
          scale: 1,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.78,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: monitorRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.signal-line-draw',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Subtle 2.5D pointer response for the alien inside the Signal broadcast screen
  useEffect(() => {
    const monitor = monitorRef.current;
    if (!monitor) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    const alienX = gsap.quickTo(alienRef.current, 'x', {
      duration: 0.65,
      ease: 'power3.out',
    });
    const alienY = gsap.quickTo(alienRef.current, 'y', {
      duration: 0.65,
      ease: 'power3.out',
    });

    const handleMove = (e: PointerEvent) => {
      const rect = monitor.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      alienX(nx * 14);
      alienY(ny * 8);
    };

    const handleLeave = () => {
      alienX(0);
      alienY(0);
    };

    monitor.addEventListener('pointermove', handleMove, { passive: true });
    monitor.addEventListener('pointerleave', handleLeave);
    return () => {
      monitor.removeEventListener('pointermove', handleMove);
      monitor.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <section
      id="signal"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 bg-[#EAE7DD] border-b-2 border-[#0B1221] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section kicker + horizontal drawing signal rules */}
        <div className="flex items-center gap-4 mb-10">
          <div className="signal-line-draw h-[2px] flex-1 bg-[#0B1221] origin-left" />
          <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#0B1221] whitespace-nowrap">
            Broadcast Interruption
          </span>
          <div className="signal-line-draw h-[2px] flex-1 bg-[#12FF1A] origin-right" />
        </div>

        {/* Centerpiece dark navy broadcast interface */}
        <div
          ref={monitorRef}
          className="wave-hover-boost relative bg-[#08111F] text-[#F3F1EA] border-[3px] border-[#0B1221] shadow-[0_0_0_3px_#12FF1A,12px_12px_0_#0B1221] overflow-hidden"
        >
          {/* Subtle scan lines inside broadcast screen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 scanline-overlay opacity-75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#12FF1A]/10 to-transparent animate-scan-beam"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[44%] h-8 bg-gradient-to-r from-transparent via-[#12FF1A]/20 to-transparent mix-blend-screen animate-interference-rare"
          />

          {/* Top Broadcast Control Strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-[#12FF1A]/30">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-[#FF2929] animate-onair" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#F3F1EA]">
                Live Broadcast / {current.status}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#12FF1A]">
                {current.channel}
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#08111F] bg-[#12FF1A] px-2.5 py-1">
                On Air
              </span>
            </div>
          </div>

          {/* Monitor Main Stage */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 px-6 sm:px-10 lg:px-12 pt-10 lg:pt-14 pb-0 min-h-[430px] lg:min-h-[470px]">
            {/* Statement Copy */}
            <div
              className={`lg:col-span-7 pb-10 lg:pb-14 ${
                switching ? 'animate-glitch-once' : ''
              }`}
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#12FF1A] mb-4">
                <span>{current.label}</span>
                <span aria-hidden="true">·</span>
                <span>Intercepted Statement 0{channelIdx + 1}</span>
              </div>

              <h2
                className="font-display-tight font-black uppercase text-[#F3F1EA] text-balance"
                style={{ fontSize: 'clamp(2.85rem, 5.5vw, 5.1rem)' }}
              >
                {current.headline}
              </h2>

              <p className="mt-4 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.02em] text-[#12FF1A]">
                {current.subline}
              </p>

              <p className="mt-5 max-w-xl text-[16px] sm:text-[17px] leading-relaxed text-[#D8DEE9]">
                {current.description}
              </p>

              {/* Channel Tuner Interactive Controls */}
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {SIGNAL_CHANNELS.map((ch, idx) => {
                  const active = idx === channelIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleTune(idx)}
                      className={`px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] border-2 transition-all duration-150 cursor-pointer whitespace-nowrap active:translate-y-0.5 ${
                        active
                          ? 'bg-[#12FF1A] text-[#08111F] border-[#12FF1A] shadow-[3px_3px_0_rgba(243,241,234,0.3)]'
                          : 'bg-transparent text-[#F3F1EA] border-[#F3F1EA]/30 hover:border-[#12FF1A] hover:text-[#12FF1A] hover:-translate-y-0.5'
                      }`}
                    >
                      {ch.channel} · {ch.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hijacked RV Window Broadcast Feed */}
            <div className="lg:col-span-5 relative flex items-center justify-center pb-10 lg:pb-14">
              <div
                ref={alienRef}
                className={`relative w-full will-change-transform transition-transform duration-300 ${
                  switching ? 'scale-[1.02] -translate-x-1' : 'scale-100'
                }`}
              >
                <div className="relative aspect-[16/9] w-full border-2 border-[#12FF1A] shadow-[8px_8px_0_rgba(18,255,26,0.22)] bg-[#060D19] overflow-hidden">
                  <img
                    src={ASSETS.paulRvWindow}
                    alt="PAUL looking through an RV window during the broadcast takeover"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_25%] transition-transform duration-500 hover:scale-[1.04]"
                  />
                  {/* Subtle scanlines and contrast scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 scanline-overlay opacity-55"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#08111F]/40 via-transparent to-[#12FF1A]/10"
                  />
                  {/* Small feed tag inside screen corner */}
                  <div className="pointer-events-none absolute top-2.5 left-3 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#12FF1A] bg-[#08111F]/80 px-2 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF2929] animate-onair" />
                    <span>Live Feed</span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2.5 right-3 text-[#12FF1A]/85"
                  >
                    <CrosshairMark className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Waveform Readout Bar */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#060D19] border-t border-[#12FF1A]/30">
            <div className="flex items-center gap-4">
              <div className="w-24 sm:w-32 h-3 broadcast-stripes-green opacity-80" aria-hidden="true" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#D8DEE9]/80">
                Frequency Locked
              </span>
            </div>

            <div className="flex items-center gap-4">
              <AnimatedWaveform
                bars={current.waveSeed}
                className="h-7 w-32 sm:w-44"
                color="#12FF1A"
              />
              <span className="font-mono text-xs font-bold text-[#12FF1A] tabular-nums">
                {current.channel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
