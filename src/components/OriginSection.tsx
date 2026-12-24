import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSETS, ORIGIN_LOGS, PAUL_CONFIG } from '../lib/constants';
import { CrosshairMark } from './BroadcastMark';

gsap.registerPlugin(ScrollTrigger);

export function OriginSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [activeId, setActiveId] = useState(ORIGIN_LOGS[0].id);

  const activeLog =
    ORIGIN_LOGS.find((log) => log.id === activeId) ?? ORIGIN_LOGS[0];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        portraitWrapRef.current,
        { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.85 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.88,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: portraitWrapRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Subtle vertical parallax on the alien artwork relative to its dossier frame
      gsap.to(portraitImgRef.current, {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        '.origin-decode',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="origin"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 border-b-2 border-[#0B1221] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top unboxed metadata strip */}
        <div className="origin-decode flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#0B1221]/20 mb-12 lg:mb-16">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#4A5466]">
            <span className="text-[#0B1221] font-bold">About {PAUL_CONFIG.name}</span>
            <span aria-hidden="true">/</span>
            <span>The Alien</span>
            <span aria-hidden="true">/</span>
            <span>{PAUL_CONFIG.chain}</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B1221]">
            <span className="w-2 h-2 bg-[#12FF1A] border border-[#0B1221]" />
            <span>The Invasion Has Begun</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Intercepted Alien Dossier Portrait */}
          <div className="lg:col-span-5 relative flex flex-col justify-between">
            <div className="relative">
              {/* Outer registration ticks */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-4 -left-4 w-7 h-7 border-t-2 border-l-2 border-[#0B1221]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -bottom-4 -right-4 w-7 h-7 border-b-2 border-r-2 border-[#12FF1A]"
              />

              <div
                ref={portraitWrapRef}
                className="relative bg-[#08111F] border-2 border-[#0B1221] shadow-[10px_10px_0_#12FF1A] overflow-hidden card-broadcast-hover"
              >
                {/* Technical grid backdrop inside dossier plate */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25 scanline-overlay"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(18,255,26,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,255,26,0.18) 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />

                {/* Top plate bar */}
                <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-[#12FF1A]/35 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#12FF1A]">
                  <span>Subject · Paul</span>
                  <span>{PAUL_CONFIG.channel}</span>
                </div>

                {/* Paul Backpack Dossier Portrait (cropped cleanly past top edge bar) */}
                <div className="relative aspect-[4/4.3] overflow-hidden bg-[#111927]">
                  <div
                    ref={portraitImgRef}
                    className="relative w-full h-[112%] -top-[6%] will-change-transform"
                  >
                    <img
                      src={ASSETS.paulBackpack}
                      alt="PAUL wearing a backpack with a confident smirk"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[50%_26%] scale-[1.06] transition-transform duration-500 hover:scale-[1.1]"
                    />
                  </div>
                  {/* Subtle editorial broadcast scrim & scanlines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 scanline-overlay opacity-45"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08111F]/65 via-[#08111F]/20 to-transparent"
                  />
                </div>

                {/* Crosshair detail */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-4 text-[#12FF1A]/85 z-20"
                >
                  <CrosshairMark className="w-7 h-7" />
                </div>
              </div>
            </div>

            <div className="origin-decode mt-7 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5466]">
              <span>Subject · {PAUL_CONFIG.name}</span>
              <span>Status: {PAUL_CONFIG.ticker} on {PAUL_CONFIG.chain}</span>
            </div>
          </div>

          {/* Right: Editorial Story & Interactive Transmission Log */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h2
              ref={titleRef}
              className="font-display-tight font-black uppercase text-[#0B1221] text-balance"
              style={{ fontSize: 'clamp(3rem, 5.8vw, 5.4rem)' }}
            >
              <span className="inline-block text-[#0B1221] headline-offset-interactive">
                {PAUL_CONFIG.name}
              </span>{' '}
              came for the memes.
            </h2>

            <p className="origin-decode mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#4A5466]">
              PAUL intercepted a strange signal from Earth — Crypto Twitter. He saw
              humans trading dogs, frogs, and cats while talking about going to the
              moon. As someone who casually visits the moon on weekends, PAUL decided
              it was time to step in.
            </p>

            {/* Interactive Log Switcher */}
            <div
              role="tablist"
              aria-label="Origin transmission logs"
              className="origin-decode mt-10 grid grid-cols-3 border-2 border-[#0B1221] bg-[#EAE7DD]"
            >
              {ORIGIN_LOGS.map((log, idx) => {
                const isActive = log.id === activeLog.id;
                return (
                  <button
                    key={log.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(log.id)}
                    className={`px-3 sm:px-5 py-3.5 text-left transition-colors cursor-pointer ${
                      idx > 0 ? 'border-l-2 border-[#0B1221]' : ''
                    } ${
                      isActive
                        ? 'bg-[#12FF1A] text-[#0B1221]'
                        : 'bg-[#EAE7DD] text-[#0B1221] hover:bg-[#F3F1EA]'
                    }`}
                  >
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">
                      Log {log.index}
                    </span>
                    <span className="block font-display text-base sm:text-xl font-extrabold uppercase tracking-[0.04em] leading-none mt-1 truncate">
                      {log.code}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Transmission Log Content */}
            <div
              key={activeLog.id}
              role="tabpanel"
              className="mt-6 pt-6 border-t-2 border-[#0B1221] animate-glitch-once"
            >
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A8F0F]">
                {activeLog.meta}
              </div>
              <h3 className="mt-2 font-display-tight text-3xl sm:text-4xl font-black uppercase text-[#0B1221]">
                {activeLog.title}
              </h3>
              <p className="mt-4 max-w-2xl text-[16px] sm:text-[17px] leading-relaxed text-[#0B1221]/90">
                {activeLog.body}
              </p>
              <p className="mt-4 max-w-2xl font-mono text-xs sm:text-[13px] leading-relaxed text-[#4A5466]">
                {activeLog.note}
              </p>
            </div>

            {/* Quiet structural summary line */}
            <div className="mt-10 pt-5 border-t border-[#0B1221]/20 flex flex-wrap items-center gap-x-8 gap-y-3">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4A5466]">
                  Chain
                </span>
                <span className="font-display text-2xl font-black uppercase text-[#0B1221]">
                  {PAUL_CONFIG.chain}
                </span>
              </div>
              <span aria-hidden="true" className="hidden sm:block h-8 w-px bg-[#0B1221]/20" />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4A5466]">
                  Tax
                </span>
                <span className="font-display text-2xl font-black uppercase text-[#0B1221] tabular-nums">
                  0/0
                </span>
              </div>
              <span aria-hidden="true" className="hidden sm:block h-8 w-px bg-[#0B1221]/20" />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4A5466]">
                  Supply
                </span>
                <span className="font-display text-2xl font-black uppercase text-[#0B1221] tabular-nums">
                  1,000,000,000
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
