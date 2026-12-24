import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Radio } from 'lucide-react';
import { BROADCAST_CAPTIONS, PAUL_CONFIG } from '../lib/constants';
import { AlienPortrait } from './AlienPortrait';

gsap.registerPlugin(ScrollTrigger);

interface CommunitySectionProps {
  onVerifyClick: () => void;
  onCopyCA: () => void;
  copiedCA: boolean;
}

export function CommunitySection({
  onVerifyClick,
  onCopyCA,
  copiedCA,
}: CommunitySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const alienCardRef = useRef<HTMLDivElement>(null);
  const alienRef = useRef<HTMLDivElement>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopyCaption = async (caption: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(caption);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = caption;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore fallback error
      }
      document.body.removeChild(textarea);
    }
    setCopiedIdx(idx);
    window.setTimeout(() => setCopiedIdx(null), 1800);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.comm-stagger',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.66,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.to(alienRef.current, {
        y: -22,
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

  // Gentle 2.5D pointer response on center alien card (desktop only)
  useEffect(() => {
    const card = alienCardRef.current;
    if (!card) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    const ax = gsap.quickTo(alienRef.current, 'x', {
      duration: 0.55,
      ease: 'power3.out',
    });
    const handleMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      ax(nx * 14);
    };
    const handleLeave = () => ax(0);

    card.addEventListener('pointermove', handleMove, { passive: true });
    card.addEventListener('pointerleave', handleLeave);
    return () => {
      card.removeEventListener('pointermove', handleMove);
      card.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <section
      id="community"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 border-b-2 border-[#0B1221] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial headline */}
        <div className="max-w-4xl">
          <div className="comm-stagger font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#0A8F0F] mb-4">
            Community · The Alien Army
          </div>
          <h2
            className="comm-stagger font-display-tight font-black uppercase text-[#0B1221]"
            style={{ fontSize: 'clamp(3rem, 6.2vw, 5.8rem)' }}
          >
            The Alien{' '}
            <span className="inline-block headline-offset-interactive">
              Army.
            </span>
          </h2>
          <p className="comm-stagger mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A5466]">
            This is where the real degens gather. Daily mission updates, meme
            contests with rewards, organic growth and raids, and long-term
            community building.
          </p>
        </div>

        {/* Asymmetric 12-col editorial spread */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left column: Official Telegram & X destinations + CA announcement */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="comm-stagger card-broadcast-hover flex-1 bg-[#F3F1EA] border-2 border-[#0B1221] shadow-[6px_6px_0_#0B1221] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#4A5466]">
                  <span>Join the Movement</span>
                  <span className="text-[#0A8F0F] font-bold">Live</span>
                </div>
                <h3 className="mt-4 font-display-tight text-4xl font-black uppercase text-[#0B1221]">
                  Telegram &amp; X
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A5466]">
                  Daily mission updates, meme contests with rewards, organic
                  growth and raids — join the Alien Army on Telegram and follow{' '}
                  <strong className="text-[#0B1221]">{PAUL_CONFIG.handle}</strong>{' '}
                  on X.
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-2.5">
                <a
                  href={PAUL_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-broadcast-primary px-5 py-3 font-display text-lg font-extrabold uppercase tracking-[0.06em] inline-flex items-center justify-between"
                >
                  <span>Join Telegram</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
                <a
                  href={PAUL_CONFIG.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-broadcast-secondary px-5 py-2.5 font-display text-base font-extrabold uppercase tracking-[0.06em] inline-flex items-center justify-between"
                >
                  <span>X · {PAUL_CONFIG.handle}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="comm-stagger bg-[#08111F] text-[#F3F1EA] border-2 border-[#0B1221] shadow-[6px_6px_0_#12FF1A] p-6 sm:p-7 transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#12FF1A]">
                <Radio className="w-3.5 h-3.5" />
                <span>Official CA · Live</span>
              </div>
              <h3 className="mt-3 font-display-tight text-3xl font-black uppercase text-[#F3F1EA]">
                Verified on Solana
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D8DEE9]">
                Always double-check against {PAUL_CONFIG.handle}. No fakes. Only
                the real {PAUL_CONFIG.ticker}.
              </p>
              <code className="mt-3 block font-mono text-[11px] text-[#12FF1A] bg-[#0B1221] border border-[#12FF1A]/30 px-3 py-2 break-all">
                {PAUL_CONFIG.contractAddress}
              </code>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onCopyCA}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#12FF1A] text-[#08111F] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-[#38FF3E] transition-colors"
                >
                  {copiedCA ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy CA
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onVerifyClick}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#F3F1EA]/40 text-[#F3F1EA] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer hover:border-[#12FF1A] hover:text-[#12FF1A] transition-colors"
                >
                  How to Buy
                </button>
              </div>
            </div>
          </div>

          {/* Center column: Alien Mascot Visual Anchor */}
          <div
            ref={alienCardRef}
            className="lg:col-span-4 card-broadcast-hover relative flex items-end justify-center bg-[#08111F] border-2 border-[#0B1221] shadow-[6px_6px_0_#0B1221] overflow-hidden pt-8 px-6 min-h-[380px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 scanline-overlay"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 border-b border-[#12FF1A]/30 font-mono text-[10px] uppercase tracking-[0.18em] text-[#12FF1A]"
            >
              <span>The Alien Army</span>
              <span>{PAUL_CONFIG.channel}</span>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(circle_at_50%_60%,rgba(18,255,26,0.22),transparent_70%)]"
            />
            <div ref={alienRef} className="relative z-10 w-64 sm:w-72 translate-y-4 will-change-transform">
              <AlienPortrait
                alt="$PAUL alien army mascot"
                className="w-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)]"
              />
            </div>
          </div>

          {/* Right column: Copyable Meme Energy Lines */}
          <div className="lg:col-span-4 comm-stagger card-broadcast-hover bg-[#EAE7DD] border-2 border-[#0B1221] shadow-[6px_6px_0_#0B1221] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#4A5466]">
                <span>PAUL Energy</span>
                <span>03 Lines</span>
              </div>
              <h3 className="mt-4 font-display-tight text-4xl font-black uppercase text-[#0B1221]">
                Create Your Own
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A5466]">
                Tag {PAUL_CONFIG.handle} and use #PAUL. Best memes get featured
                and rewarded.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                {BROADCAST_CAPTIONS.map((caption, idx) => {
                  const isCopied = copiedIdx === idx;
                  return (
                    <button
                      key={caption}
                      type="button"
                      onClick={() => handleCopyCaption(caption, idx)}
                      className={`group w-full text-left p-3.5 border-2 border-[#0B1221] transition-all duration-150 cursor-pointer flex items-start justify-between gap-3 active:translate-y-0.5 ${
                        isCopied
                          ? 'bg-[#12FF1A]'
                          : 'bg-[#F3F1EA] hover:bg-[#12FF1A]'
                      }`}
                    >
                      <span className="font-mono text-[12px] leading-snug text-[#0B1221]">
                        {caption}
                      </span>
                      <span className="shrink-0 mt-0.5 inline-flex items-center gap-1 text-[#0B1221] font-mono text-[10px] font-bold uppercase">
                        {isCopied ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <Copy className="w-4 h-4 opacity-70 group-hover:opacity-100" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A5466]">
              Click any line to copy instantly
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
