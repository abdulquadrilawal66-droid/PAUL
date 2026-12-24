import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS, PAUL_CONFIG } from '../lib/constants';
import { AnimatedWaveform } from './BroadcastMark';

gsap.registerPlugin(ScrollTrigger);

interface JoinCtaSectionProps {
  onVerifyClick: () => void;
}

export function JoinCtaSection({ onVerifyClick }: JoinCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.join-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.to(portraitRef.current, {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="join"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 bg-[#08111F] text-[#F3F1EA] overflow-hidden border-b-2 border-[#0B1221]"
    >
      {/* Subtle CRT scanlines across dark finale */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 scanline-overlay opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] bottom-[-10%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(18,255,26,0.16),transparent_65%)]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="join-reveal inline-flex items-center gap-3 mb-6">
              <span className="w-3 h-3 rounded-full bg-[#FF2929] animate-onair" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#12FF1A]">
                On Air · The Takeover
              </span>
            </div>

            <h2
              className="join-reveal font-display-tight font-black uppercase text-[#F3F1EA] text-balance"
              style={{ fontSize: 'clamp(3.2rem, 6.6vw, 6.1rem)' }}
            >
              The comeback starts now.{' '}
              <span className="text-[#12FF1A] block sm:inline">
                Join the Alien Army.
              </span>
            </h2>

            <p className="join-reveal mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#D8DEE9]">
              A meme. A movement. A community. Join the Alien Army on Telegram,
              follow {PAUL_CONFIG.handle} on X, and get ready for the official{' '}
              {PAUL_CONFIG.ticker} CA drop on {PAUL_CONFIG.chain}.
            </p>

            <div className="join-reveal mt-9 flex flex-wrap items-center gap-4">
              <a
                href={PAUL_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-broadcast-primary px-7 py-4 font-display text-[21px] font-extrabold uppercase tracking-[0.06em] inline-flex items-center gap-2 whitespace-nowrap"
              >
                Join the Takeover
                <ArrowUpRight className="w-5 h-5" />
              </a>

              <button
                type="button"
                onClick={onVerifyClick}
                className="btn-broadcast-dark px-7 py-4 font-display text-[21px] font-extrabold uppercase tracking-[0.06em] inline-flex items-center justify-center cursor-pointer whitespace-nowrap"
              >
                Enter the Mission
              </button>
            </div>

            <div className="join-reveal wave-hover-boost mt-10 flex items-center gap-4">
              <AnimatedWaveform className="h-6 w-28" color="#12FF1A" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D8DEE9]/75">
                The invasion continues · {PAUL_CONFIG.handle}
              </span>
            </div>
          </div>

          {/* Right Alien Anchor */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] border-2 border-[#12FF1A] shadow-[10px_10px_0_#12FF1A] bg-[#0B1221] overflow-hidden pt-4 px-4 pb-4 transition-transform duration-300 hover:-translate-x-1 hover:-translate-y-1">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#12FF1A] pb-3 border-b border-[#12FF1A]/30">
                <span>Final Feed</span>
                <span>{PAUL_CONFIG.ticker}</span>
              </div>
              <div className="relative aspect-square mt-3 overflow-hidden border border-[#12FF1A]/25 bg-[#111927]">
                <div ref={portraitRef} className="w-full h-[112%] -top-[6%] relative will-change-transform">
                  <img
                    src={ASSETS.paulBackpack}
                    alt="PAUL closing broadcast portrait"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_26%] scale-[1.06]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 scanline-overlay opacity-40"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
