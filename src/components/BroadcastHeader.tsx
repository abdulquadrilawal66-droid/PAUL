import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, PAUL_CONFIG } from '../lib/constants';

const NAV_ITEMS = [
  { label: 'ORIGIN', href: '#origin', id: 'origin', external: false },
  { label: 'SIGNAL', href: '#signal', id: 'signal', external: false },
  { label: 'CHART', href: '#market', id: 'market', external: false },
  { label: 'COMMUNITY', href: '#community', id: 'community', external: false },
  { label: 'X', href: PAUL_CONFIG.xUrl, id: 'x', external: true },
] as const;

export function BroadcastHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = ['origin', 'signal', 'market', 'community'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 w-full border-b-2 border-[#0B1221] transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F3F1EA]/98 shadow-[0_4px_20px_rgba(11,18,33,0.08)] backdrop-blur-md'
          : 'bg-[#F3F1EA]/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2 text-[#0B1221] transition-opacity whitespace-nowrap shrink-0"
          aria-label="$PAUL Home"
        >
          <img
            src={ASSETS.navLogo}
            alt="$PAUL logo"
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="w-10 h-10 object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 shrink-0"
          />
          <span className="font-display-tight text-[32px] font-black tracking-tight uppercase leading-none">
            {PAUL_CONFIG.ticker}
          </span>
        </a>

        {/* Zone 2: Clean single-line nav links with hairline separators */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center"
        >
          {NAV_ITEMS.map((item, idx) => {
            const isActive = !item.external && activeSection === item.id;
            return (
              <div key={item.label} className="flex items-center">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-4 w-px bg-[#0B1221]/25 mx-3.5 lg:mx-6"
                  />
                )}
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  data-active={isActive ? 'true' : 'false'}
                  className={`nav-link-signal font-display text-[17px] font-extrabold uppercase tracking-[0.06em] relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#0A8F0F]' : 'text-[#0B1221] hover:text-[#0A8F0F]'
                  }`}
                >
                  {item.label}
                </a>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA button (Official Telegram) + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PAUL_CONFIG.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center btn-broadcast-secondary px-5 py-2.5 font-display text-[15px] font-extrabold uppercase tracking-[0.08em] whitespace-nowrap shrink-0"
          >
            Join the Takeover
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border-2 border-[#0B1221] bg-[#F3F1EA] text-[#0B1221] hover:bg-[#12FF1A] transition-colors cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="md:hidden border-t-2 border-[#0B1221] bg-[#F3F1EA]">
          <nav
            aria-label="Mobile navigation"
            className="px-5 py-5 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={() => setMenuOpen(false)}
                className="py-3 border-b border-[#0B1221]/15 font-display text-2xl font-extrabold uppercase tracking-[0.05em] text-[#0B1221] flex items-center justify-between hover:text-[#0A8F0F]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#4A5466]">
                  {item.external ? '↗' : '→'}
                </span>
              </a>
            ))}
            <a
              href={PAUL_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-4 w-full btn-broadcast-primary py-3.5 font-display text-lg font-extrabold uppercase tracking-[0.08em] text-center"
            >
              Join the Takeover
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
