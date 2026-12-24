import { Check, Copy } from 'lucide-react';
import { ASSETS, PAUL_CONFIG } from '../lib/constants';

interface FooterProps {
  onCopyCA: () => void;
  copiedCA: boolean;
}

export function Footer({ onCopyCA, copiedCA }: FooterProps) {
  return (
    <footer className="bg-[#F3F1EA] text-[#0B1221] py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#0B1221]/20">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[#0B1221] group"
            >
              <img
                src={ASSETS.navLogo}
                alt="$PAUL logo"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-10 h-10 object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 shrink-0"
              />
              <span className="font-display-tight text-4xl font-black uppercase">
                {PAUL_CONFIG.name}
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4A5466]">
              A meme. A movement. A community. {PAUL_CONFIG.ticker} on{' '}
              {PAUL_CONFIG.chain}.
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A5466]">
              <a
                href={PAUL_CONFIG.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0B1221] font-semibold underline decoration-[#12FF1A] underline-offset-4 hover:text-[#0A8F0F] transition-colors"
              >
                X
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PAUL_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0B1221] font-semibold underline decoration-[#12FF1A] underline-offset-4 hover:text-[#0A8F0F] transition-colors"
              >
                Telegram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PAUL_CONFIG.chartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0B1221] font-semibold underline decoration-[#12FF1A] underline-offset-4 hover:text-[#0A8F0F] transition-colors"
              >
                Chart
              </a>
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A5466] mb-4">
              Broadcast Map
            </span>
            <ul className="space-y-2.5 font-display text-xl font-extrabold uppercase tracking-[0.04em]">
              <li>
                <a href="#origin" className="hover:text-[#0A8F0F] transition-colors">
                  Origin
                </a>
              </li>
              <li>
                <a href="#signal" className="hover:text-[#0A8F0F] transition-colors">
                  Signal
                </a>
              </li>
              <li>
                <a href="#market" className="hover:text-[#0A8F0F] transition-colors">
                  Market Feed
                </a>
              </li>
              <li>
                <a href="#community" className="hover:text-[#0A8F0F] transition-colors">
                  Community
                </a>
              </li>
              <li>
                <a
                  href={PAUL_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0A8F0F] transition-colors"
                >
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href={PAUL_CONFIG.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0A8F0F] transition-colors"
                >
                  X ({PAUL_CONFIG.handle})
                </a>
              </li>
            </ul>
          </div>

          {/* Official CA Copy */}
          <div className="md:col-span-4">
            <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A5466] mb-4">
              Official Contract Address
            </span>
            <button
              type="button"
              onClick={onCopyCA}
              className="w-full text-left flex items-center justify-between gap-3 px-4 py-3 bg-[#EAE7DD] border-2 border-[#0B1221] hover:bg-[#12FF1A] transition-colors cursor-pointer"
            >
              <span className="font-mono text-[11px] sm:text-xs font-semibold text-[#0B1221] truncate">
                {PAUL_CONFIG.contractAddress}
              </span>
              <span className="shrink-0 inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase">
                {copiedCA ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    Copy
                    <Copy className="w-3.5 h-3.5" />
                  </>
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Legal & honest disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#4A5466]">
          <p className="max-w-2xl leading-relaxed">
            {PAUL_CONFIG.ticker} is a community-driven meme coin. Not financial
            advice. DYOR. Crypto can go to zero.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B1221] whitespace-nowrap shrink-0">
            © 2026 The Paul Token. The invasion continues.
          </p>
        </div>
      </div>
    </footer>
  );
}
