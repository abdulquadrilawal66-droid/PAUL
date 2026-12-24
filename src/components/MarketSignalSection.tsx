import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import { PAUL_CONFIG } from '../lib/constants';
import { AnimatedWaveform, CrosshairMark } from './BroadcastMark';

gsap.registerPlugin(ScrollTrigger);

type Timeframe = 'h1' | 'h6' | 'h24';

interface DexPairData {
  pairAddress?: string;
  url?: string;
  baseToken?: { symbol?: string; name?: string };
  quoteToken?: { symbol?: string };
  priceUsd?: string;
  marketCap?: number;
  fdv?: number;
  liquidity?: { usd?: number };
  priceChange?: { h1?: number; h6?: number; h24?: number };
  txns?: {
    h1?: { buys?: number; sells?: number };
    h6?: { buys?: number; sells?: number };
    h24?: { buys?: number; sells?: number };
  };
  volume?: { h1?: number; h6?: number; h24?: number };
}

const TIMEFRAMES: { key: Timeframe; label: string; interval: string }[] = [
  { key: 'h1', label: 'H1', interval: '5' },
  { key: 'h6', label: 'H6', interval: '15' },
  { key: 'h24', label: 'H24', interval: '60' },
];

const FEED_WAVE = [32, 68, 44, 92, 58, 84, 38, 76, 48, 96, 62, 42];

function formatUsdPrice(price?: string): string {
  if (!price) return '—';
  const num = Number(price);
  if (!Number.isFinite(num) || num <= 0) return '—';
  if (num >= 1) return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`;
  if (num >= 0.01) return `$${num.toFixed(4)}`;
  if (num >= 0.0001) return `$${num.toFixed(6)}`;
  return `$${num.toFixed(8)}`;
}

function formatCompactUsd(value?: number): string {
  if (value === undefined || value === null || !Number.isFinite(value)) return '—';
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

function formatInt(value?: number): string {
  if (value === undefined || value === null || !Number.isFinite(value)) return '—';
  return value.toLocaleString('en-US');
}

export function MarketSignalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [timeframe, setTimeframe] = useState<Timeframe>('h24');
  const [pairData, setPairData] = useState<DexPairData | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(PAUL_CONFIG.pairAddress));
  const [fetchError, setFetchError] = useState<boolean>(false);
  const [iframeLoaded, setIframeLoaded] = useState<boolean>(false);
  const [chartInteractive, setChartInteractive] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const hasConfiguredPair = Boolean(PAUL_CONFIG.pairAddress.trim());
  const activeTf =
    TIMEFRAMES.find((t) => t.key === timeframe) ?? TIMEFRAMES[2];

  const embedUrl = hasConfiguredPair
    ? `https://dexscreener.com/solana/${PAUL_CONFIG.pairAddress}?embed=1&loadChartSettings=0&trades=0&tabs=0&info=0&chartLeftToolbar=0&chartDefaultOnMobile=1&chartTheme=dark&theme=dark&chartStyle=1&chartType=usd&interval=${activeTf.interval}`
    : '';

  const dexUrl = pairData?.url || PAUL_CONFIG.chartUrl;

  const fetchMarketData = useCallback(async () => {
    if (!hasConfiguredPair) {
      setLoading(false);
      return;
    }

    try {
      setFetchError(false);
      const res = await fetch(PAUL_CONFIG.dexScreenerApiUrl, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('DexScreener response error');
      const json = (await res.json()) as {
        pair?: DexPairData | null;
        pairs?: DexPairData[] | null;
      };
      const pair = json.pair ?? json.pairs?.[0] ?? null;
      setPairData(pair);
      if (pair) {
        setLastUpdated(
          new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })
        );
      } else {
        setFetchError(true);
      }
    } catch {
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  }, [hasConfiguredPair]);

  useEffect(() => {
    fetchMarketData();
    if (!hasConfiguredPair) return;

    const interval = window.setInterval(() => {
      if (!document.hidden) {
        fetchMarketData();
      }
    }, 30000);

    return () => window.clearInterval(interval);
  }, [fetchMarketData, hasConfiguredPair]);

  // Allow pressing Escape to re-lock chart so page scrolling resumes immediately
  useEffect(() => {
    if (!chartInteractive) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChartInteractive(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [chartInteractive]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { y: 34, opacity: 0, clipPath: 'inset(4% 0% 4% 0%)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.78,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.market-metric',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.market-metrics-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Derived metrics for selected timeframe (never fabricated)
  const changeVal = pairData?.priceChange?.[timeframe];
  const hasChange = typeof changeVal === 'number' && Number.isFinite(changeVal);
  const isPositive = hasChange && changeVal >= 0;

  const buys = pairData?.txns?.[timeframe]?.buys;
  const sells = pairData?.txns?.[timeframe]?.sells;
  const totalTxns =
    typeof buys === 'number' && typeof sells === 'number'
      ? buys + sells
      : undefined;
  const buyShare =
    typeof buys === 'number' && typeof totalTxns === 'number' && totalTxns > 0
      ? Math.round((buys / totalTxns) * 100)
      : null;

  const volumeVal = pairData?.volume?.[timeframe];
  const mcapVal = pairData?.marketCap ?? pairData?.fdv;
  const liquidityVal = pairData?.liquidity?.usd;
  const tokenPairLabel =
    pairData?.baseToken?.symbol && pairData?.quoteToken?.symbol
      ? `$${pairData.baseToken.symbol.replace(/^\$/, '')} / ${pairData.quoteToken.symbol}`
      : '$PAUL / SOL';

  const statusText = hasConfiguredPair
    ? 'LIVE SIGNAL'
    : 'SIGNAL PENDING';

  return (
    <section
      id="market"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 bg-[#F3F1EA] border-b-2 border-[#0B1221] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#0A8F0F] mb-3">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  hasConfiguredPair
                    ? 'bg-[#12FF1A] border border-[#0B1221] animate-live-green'
                    : 'bg-[#FF2929] animate-onair'
                }`}
              />
              <span>Live Transmission / Market Signal</span>
            </div>
            <h2
              className="font-display-tight font-black uppercase text-[#0B1221]"
              style={{ fontSize: 'clamp(2.9rem, 5.8vw, 5.2rem)' }}
            >
              The{' '}
              <span className="inline-block headline-offset-interactive">
                {PAUL_CONFIG.ticker}
              </span>{' '}
              Market Feed
            </h2>
          </div>

          {/* Timeframe Switcher (H1 / H6 / H24) */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <div
              role="group"
              aria-label="Chart and metric timeframe"
              className="inline-flex border-2 border-[#0B1221] bg-[#EAE7DD]"
            >
              {TIMEFRAMES.map((tf, idx) => {
                const active = tf.key === timeframe;
                return (
                  <button
                    key={tf.key}
                    type="button"
                    onClick={() => {
                      if (tf.key !== timeframe) {
                        setIframeLoaded(false);
                        setTimeframe(tf.key);
                      }
                    }}
                    aria-pressed={active}
                    className={`px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                      idx > 0 ? 'border-l-2 border-[#0B1221]' : ''
                    } ${
                      active
                        ? 'bg-[#12FF1A] text-[#0B1221]'
                        : 'text-[#0B1221] hover:bg-[#F3F1EA]'
                    }`}
                  >
                    {tf.label}
                  </button>
                );
              })}
            </div>

            {hasConfiguredPair && (
              <button
                type="button"
                onClick={fetchMarketData}
                aria-label="Refresh live market metrics"
                className="w-10 h-10 inline-flex items-center justify-center border-2 border-[#0B1221] bg-[#F3F1EA] text-[#0B1221] hover:bg-[#12FF1A] transition-colors cursor-pointer shrink-0"
              >
                <RefreshCw
                  className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
                />
              </button>
            )}
          </div>
        </div>

        {/* Main Framed Broadcast Chart Container */}
        <div
          ref={frameRef}
          className="relative bg-[#08111F] text-[#F3F1EA] border-[3px] border-[#0B1221] shadow-[0_0_0_2px_#12FF1A,12px_12px_0_#0B1221] overflow-hidden"
        >
          {/* Subtle travelling radioactive green signal across top frame edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-[2px] overflow-hidden z-20"
          >
            <div className="w-1/4 h-full bg-gradient-to-r from-transparent via-[#12FF1A] to-transparent animate-signal-sweep" />
          </div>

          {/* Top Broadcast Header Strip */}
          <div className="wave-hover-boost relative z-10 flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-3.5 bg-[#060D19] border-b border-[#12FF1A]/30">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  hasConfiguredPair
                    ? 'bg-[#12FF1A] animate-live-green'
                    : 'bg-[#FF2929] animate-onair'
                }`}
              />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#12FF1A]">
                {statusText}
              </span>
              <span aria-hidden="true" className="text-[#F3F1EA]/30">
                /
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F3F1EA]">
                {tokenPairLabel}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <AnimatedWaveform
                bars={FEED_WAVE}
                className="hidden sm:flex h-5 w-24"
                color="#12FF1A"
                active={hasConfiguredPair}
              />
              {hasConfiguredPair ? (
                <a
                  href={dexUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#08111F] bg-[#12FF1A] px-3 py-1.5 hover:bg-[#38FF3E] transition-colors whitespace-nowrap"
                >
                  View on DexScreener
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#D8DEE9]/75 bg-[#0B1221] border border-[#F3F1EA]/20 px-3 py-1">
                  Awaiting Pair
                </span>
              )}
            </div>
          </div>

          {/* Interactive Chart Surface (scroll-safe by default; click to unlock zoom/pan) */}
          <div
            className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] bg-[#060D19]"
            onPointerLeave={() => {
              if (chartInteractive) setChartInteractive(false);
            }}
          >
            {hasConfiguredPair ? (
              <>
                {!iframeLoaded && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#060D19] px-6 text-center">
                    <CrosshairMark className="w-10 h-10 text-[#12FF1A] animate-pulse" />
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[#12FF1A]">
                      Locking onto Market Signal...
                    </p>
                  </div>
                )}

                <iframe
                  key={embedUrl}
                  src={embedUrl}
                  title="$PAUL / SOL Live DexScreener Chart"
                  onLoad={() => setIframeLoaded(true)}
                  loading="lazy"
                  className={`w-full h-full border-0 bg-[#060D19] transition-opacity ${
                    chartInteractive ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                  allow="clipboard-write"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                />

                {/* Transparent scroll-passthrough shield when locked so wheel/touch always scrolls the page */}
                {iframeLoaded && !chartInteractive && (
                  <button
                    type="button"
                    onClick={() => setChartInteractive(true)}
                    aria-label="Enable interactive chart zoom and pan"
                    className="group absolute inset-0 z-20 flex items-end justify-end p-4 sm:p-5 bg-transparent cursor-pointer touch-pan-y focus-visible:outline-none"
                  >
                    <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#08111F]/92 text-[#12FF1A] border-2 border-[#12FF1A] shadow-[4px_4px_0_#0B1221] font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:bg-[#12FF1A] group-hover:text-[#08111F]">
                      Click to Interact · Scroll Safe
                    </span>
                  </button>
                )}

                {/* Lock button while interactive mode is active */}
                {iframeLoaded && chartInteractive && (
                  <button
                    type="button"
                    onClick={() => setChartInteractive(false)}
                    aria-label="Lock chart to resume page scrolling"
                    className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 inline-flex items-center gap-2 px-3.5 py-2 bg-[#12FF1A] text-[#08111F] border-2 border-[#0B1221] shadow-[4px_4px_0_#0B1221] font-mono text-[11px] font-bold uppercase tracking-[0.14em] cursor-pointer hover:bg-[#38FF3E] transition-colors"
                  >
                    Done · Resume Scroll
                  </button>
                )}
              </>
            ) : (
              /* Designed Pre-Launch State */
              <div className="relative w-full h-full flex flex-col items-center justify-center px-6 text-center scanline-overlay">
                <CrosshairMark className="w-12 h-12 text-[#12FF1A]/80 mb-5" />
                <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#12FF1A]">
                  Signal Pending / Awaiting Official Launch
                </p>
                <p className="mt-3 max-w-md text-base text-[#D8DEE9] leading-relaxed">
                  PAUL&apos;s market signal hasn&apos;t gone live yet. Stay
                  tuned for the official transmission.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a
                    href={PAUL_CONFIG.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-broadcast-primary px-6 py-3 font-display text-lg font-extrabold uppercase tracking-[0.06em] inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    Follow the Transmission
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={PAUL_CONFIG.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-broadcast-dark px-6 py-3 font-display text-lg font-extrabold uppercase tracking-[0.06em] inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    Follow PAUL on X
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Market Information Panel */}
          <div className="border-t border-[#12FF1A]/30 bg-[#08111F] p-5 sm:p-7">
            <div className="market-metrics-grid grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {/* 1. Token */}
              <div className="market-metric bg-[#0B172A] border border-[#12FF1A]/20 hover:border-[#12FF1A]/65 transition-colors p-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB0C7]">
                  Token
                </span>
                <span className="mt-1.5 block font-display text-2xl sm:text-3xl font-black uppercase text-[#F3F1EA] truncate">
                  {tokenPairLabel}
                </span>
              </div>

              {/* 2. Price USD */}
              <div className="market-metric bg-[#0B172A] border border-[#12FF1A]/20 hover:border-[#12FF1A]/65 transition-colors p-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB0C7]">
                  Price USD
                </span>
                <span className="mt-1.5 block font-mono text-lg sm:text-xl font-bold text-[#12FF1A] tabular-nums truncate">
                  {formatUsdPrice(pairData?.priceUsd)}
                </span>
              </div>

              {/* 3. Market Cap */}
              <div className="market-metric bg-[#0B172A] border border-[#12FF1A]/20 hover:border-[#12FF1A]/65 transition-colors p-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB0C7]">
                  Market Cap
                </span>
                <span className="mt-1.5 block font-mono text-lg sm:text-xl font-bold text-[#F3F1EA] tabular-nums truncate">
                  {formatCompactUsd(mcapVal)}
                </span>
              </div>

              {/* 4. Change */}
              <div className="market-metric bg-[#0B172A] border border-[#12FF1A]/20 hover:border-[#12FF1A]/65 transition-colors p-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB0C7]">
                  {activeTf.label} Change
                </span>
                <span
                  className={`mt-1.5 inline-flex items-center gap-1 font-mono text-lg sm:text-xl font-bold tabular-nums ${
                    !hasChange
                      ? 'text-[#F3F1EA]'
                      : isPositive
                      ? 'text-[#12FF1A]'
                      : 'text-[#FF5A5A]'
                  }`}
                >
                  {hasChange ? (
                    <>
                      {isPositive ? (
                        <ArrowUpRight className="w-5 h-5 shrink-0" />
                      ) : (
                        <ArrowDownRight className="w-5 h-5 shrink-0" />
                      )}
                      {`${isPositive ? '+' : ''}${changeVal.toFixed(2)}%`}
                    </>
                  ) : (
                    '—'
                  )}
                </span>
              </div>

              {/* 5. Transactions */}
              <div className="market-metric bg-[#0B172A] border border-[#12FF1A]/20 hover:border-[#12FF1A]/65 transition-colors p-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB0C7]">
                  Transactions ({activeTf.label})
                </span>
                <span className="mt-1.5 block font-mono text-lg sm:text-xl font-bold text-[#F3F1EA] tabular-nums">
                  {formatInt(totalTxns)}
                </span>
              </div>

              {/* 6. Buys / Sells */}
              <div className="market-metric bg-[#0B172A] border border-[#12FF1A]/20 hover:border-[#12FF1A]/65 transition-colors p-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB0C7]">
                  Buys / Sells ({activeTf.label})
                </span>
                <span className="mt-1.5 block font-mono text-lg sm:text-xl font-bold tabular-nums truncate">
                  {typeof buys === 'number' && typeof sells === 'number' ? (
                    <>
                      <span className="text-[#12FF1A]">{formatInt(buys)}</span>
                      <span className="text-[#9FB0C7] mx-1.5">/</span>
                      <span className="text-[#FF5A5A]">{formatInt(sells)}</span>
                    </>
                  ) : (
                    <span className="text-[#F3F1EA]">—</span>
                  )}
                </span>
                {buyShare !== null && (
                  <div
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-full bg-[#FF5A5A]/75 overflow-hidden"
                  >
                    <div
                      className="h-full bg-[#12FF1A] transition-all duration-300"
                      style={{ width: `${buyShare}%` }}
                    />
                  </div>
                )}
              </div>

              {/* 7. Volume */}
              <div className="market-metric bg-[#0B172A] border border-[#12FF1A]/20 hover:border-[#12FF1A]/65 transition-colors p-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB0C7]">
                  Volume ({activeTf.label})
                </span>
                <span className="mt-1.5 block font-mono text-lg sm:text-xl font-bold text-[#F3F1EA] tabular-nums">
                  {formatCompactUsd(volumeVal)}
                </span>
              </div>

              {/* 8. Liquidity */}
              <div className="market-metric bg-[#0B172A] border border-[#12FF1A]/20 hover:border-[#12FF1A]/65 transition-colors p-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB0C7]">
                  Liquidity
                </span>
                <span className="mt-1.5 block font-mono text-lg sm:text-xl font-bold text-[#F3F1EA] tabular-nums">
                  {formatCompactUsd(liquidityVal)}
                </span>
              </div>
            </div>

            {/* Bottom Actions & Live Attribution Strip */}
            <div className="mt-6 pt-5 border-t border-[#12FF1A]/20 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {hasConfiguredPair && (
                  <a
                    href={dexUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-broadcast-primary px-5 py-2.5 font-display text-lg font-extrabold uppercase tracking-[0.06em] inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    View on DexScreener
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={PAUL_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-broadcast-dark px-5 py-2.5 font-display text-lg font-extrabold uppercase tracking-[0.06em] inline-flex items-center gap-2 whitespace-nowrap"
                >
                  Follow the Transmission
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={PAUL_CONFIG.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 font-display text-lg font-extrabold uppercase tracking-[0.06em] text-[#F3F1EA] border-2 border-[#F3F1EA]/30 hover:border-[#12FF1A] hover:text-[#12FF1A] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  Follow PAUL on X
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#9FB0C7]">
                <span>
                  Pair:{' '}
                  <span className="text-[#F3F1EA]">
                    {PAUL_CONFIG.pairAddress.slice(0, 6)}…
                    {PAUL_CONFIG.pairAddress.slice(-6)}
                  </span>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {fetchError
                    ? 'Metrics feed unavailable — view live chart above'
                    : lastUpdated
                    ? `Updated ${lastUpdated}`
                    : 'Data via DexScreener'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
