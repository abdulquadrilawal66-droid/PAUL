interface BroadcastMarkProps {
  className?: string;
}

export function BroadcastMark({ className = 'w-7 h-7' }: BroadcastMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3C10.5 3 5.5 8.8 5.5 16.3C5.5 23.1 11.4 31.8 18 33C24.6 31.8 30.5 23.1 30.5 16.3C30.5 8.8 25.5 3 18 3Z"
        stroke="currentColor"
        strokeWidth="2.4"
        fill="none"
      />
      <path
        d="M9.8 16.4C12.3 15.6 15.1 17.5 15.7 20.6C12.9 21.1 10.2 19.3 9.8 16.4Z"
        fill="currentColor"
      />
      <path
        d="M26.2 16.4C23.7 15.6 20.9 17.5 20.3 20.6C23.1 21.1 25.8 19.3 26.2 16.4Z"
        fill="currentColor"
      />
      <circle cx="13.2" cy="18.1" r="0.9" fill="#12FF1A" />
      <circle cx="22.8" cy="18.1" r="0.9" fill="#12FF1A" />
      <path
        d="M14.5 25.2C16 26.2 20 26.2 21.5 25.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface CrosshairProps {
  className?: string;
}

export function CrosshairMark({ className = 'w-8 h-8' }: CrosshairProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="8.5" stroke="currentColor" strokeWidth="1.4" />
      <line x1="18" y1="2" x2="18" y2="34" stroke="currentColor" strokeWidth="1.4" />
      <line x1="2" y1="18" x2="34" y2="18" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

interface AnimatedWaveformProps {
  bars?: number[];
  className?: string;
  color?: string;
  active?: boolean;
}

const DEFAULT_BARS = [
  24, 52, 82, 36, 94, 62, 28, 76, 90, 44, 68, 32, 88, 50, 74, 30, 60, 42,
];

export function AnimatedWaveform({
  bars = DEFAULT_BARS,
  className = 'h-7 w-28',
  color = '#12FF1A',
  active = true,
}: AnimatedWaveformProps) {
  return (
    <div
      className={`flex items-end gap-[3px] ${className}`}
      aria-hidden="true"
    >
      {bars.map((height, idx) => (
        <span
          key={idx}
          className={`flex-1 rounded-none ${active ? 'animate-wave-bar' : ''}`}
          style={{
            height: `${height}%`,
            backgroundColor: color,
            animationDelay: `${(idx * 95) % 900}ms`,
            animationDuration: `${1.05 + (idx % 4) * 0.22}s`,
          }}
        />
      ))}
    </div>
  );
}
