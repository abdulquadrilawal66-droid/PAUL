import { ASSETS } from '../lib/constants';

interface AlienPortraitProps {
  className?: string;
  imgClassName?: string;
  alt?: string;
  priority?: boolean;
  focusY?: number;
}

/**
 * Tightly crops the transparent 2560x1600 alien mascot PNG to the character's
 * exact bounding box (x: 1362..2310, y: 264..1600) so it scales cleanly in
 * Origin, Signal, Community, and Final CTA compositions without duplicating assets.
 */
export function AlienPortrait({
  className = '',
  imgClassName = '',
  alt = '$PAUL alien mascot portrait',
  priority = false,
  focusY = -19.76,
}: AlienPortraitProps) {
  return (
    <div
      className={`relative overflow-hidden select-none pointer-events-none ${className}`}
      style={{ aspectRatio: '948 / 1336' }}
    >
      <img
        src={ASSETS.alienMascot}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        draggable={false}
        referrerPolicy="no-referrer"
        className={`absolute max-w-none ${imgClassName}`}
        style={{
          width: '270.04%',
          height: '119.76%',
          left: '-143.67%',
          top: `${focusY}%`,
        }}
      />
    </div>
  );
}
