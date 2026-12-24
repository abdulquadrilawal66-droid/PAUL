import { useEffect } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { ASSETS, HOW_TO_BUY_STEPS, PAUL_CONFIG } from '../lib/constants';

interface SignalModalProps {
  open: boolean;
  onClose: () => void;
  onCopyCA: () => void;
  copiedCA: boolean;
}

export function SignalModal({
  open,
  onClose,
  onCopyCA,
  copiedCA,
}: SignalModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="signal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1221]/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#F3F1EA] border-2 border-[#0B1221] shadow-[8px_8px_0_#12FF1A] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top dark broadcast strip */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#08111F] text-[#F3F1EA] border-b-2 border-[#0B1221]">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF2929] animate-onair" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
              Live Broadcast · Official CA Live
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-8 h-8 flex items-center justify-center border border-[#F3F1EA]/30 text-[#F3F1EA] hover:border-[#12FF1A] hover:text-[#12FF1A] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={ASSETS.navLogo}
              alt="$PAUL logo"
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              className="w-11 h-11 object-contain mix-blend-multiply shrink-0"
            />
            <h2
              id="signal-modal-title"
              className="font-display-tight text-4xl font-black uppercase text-[#0B1221]"
            >
              Get Ready for the Takeover
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-[#4A5466]">
            Always double-check the official contract address against{' '}
            <strong className="text-[#0B1221]">{PAUL_CONFIG.handle}</strong>. No
            fakes. Only the real {PAUL_CONFIG.ticker}.
          </p>

          {/* Official CA copy block + steps */}
          <div className="mt-6 bg-[#EAE7DD] border-2 border-[#0B1221] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B1221]">
                Official CA ({PAUL_CONFIG.chain})
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0A8F0F] font-bold">
                Verified Live
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <code className="font-mono text-xs sm:text-[13px] font-semibold text-[#0B1221] break-all">
                {PAUL_CONFIG.contractAddress}
              </code>
              <button
                type="button"
                onClick={onCopyCA}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 bg-[#0B1221] text-[#12FF1A] font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-[#12FF1A] hover:text-[#0B1221] border border-[#0B1221] transition-colors cursor-pointer"
              >
                {copiedCA ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <ol className="mt-4 pt-3 border-t border-[#0B1221]/20 space-y-1.5 text-sm text-[#0B1221]">
              {HOW_TO_BUY_STEPS.map((step, idx) => (
                <li key={step} className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-[#0A8F0F] shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="break-words">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={PAUL_CONFIG.jupiterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 btn-broadcast-primary px-5 py-3 font-display text-lg font-extrabold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Swap on Jupiter
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={PAUL_CONFIG.chartUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 btn-broadcast-secondary px-5 py-3 font-display text-lg font-extrabold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Live Chart
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
