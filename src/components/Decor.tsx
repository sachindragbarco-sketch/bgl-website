import Image from 'next/image';
import type { ImageRef } from '@/content/site';

/**
 * Photograph with one corner drawn as a large arc — the round bowl of the
 * "b" and "g" in the BGL symbol — plus a concentric blue line and dotted
 * cyan route that echo it. One curve per composition, per the brand book.
 */
export function ArcImage({
  image,
  corner = 'bl',
  radius = 'md',
  priority,
  sizes,
  className = '',
  imgClassName = '',
  animate,
  parallax,
}: {
  image: ImageRef;
  corner?: 'bl' | 'tr' | 'tl';
  radius?: 'sm' | 'md' | 'lg';
  priority?: boolean;
  sizes: string;
  className?: string;
  imgClassName?: string;
  animate?: boolean;
  /** image drifts inside its frame as the page scrolls */
  parallax?: boolean;
}) {
  const r = { sm: 'var(--arc-sm)', md: 'var(--arc-md)', lg: 'var(--arc-lg)' }[radius];
  const radiusProp = { bl: 'borderBottomLeftRadius', tr: 'borderTopRightRadius', tl: 'borderTopLeftRadius' }[corner];
  const pos: Record<string, React.CSSProperties> = {
    bl: { left: 0, bottom: 0, translate: '-1rem 1rem' },
    tr: { right: 0, top: 0, translate: '1rem -1rem' },
    tl: { left: 0, top: 0, translate: '-1rem -1rem' },
  };
  const ringBorders: Record<string, React.CSSProperties> = {
    bl: { borderLeftWidth: 3, borderBottomWidth: 3 },
    tr: { borderRightWidth: 3, borderTopWidth: 3 },
    tl: { borderLeftWidth: 3, borderTopWidth: 3 },
  };
  return (
    <div className={`relative [--arc-sm:5rem] [--arc-md:7rem] [--arc-lg:9rem] md:[--arc-md:10rem] md:[--arc-lg:14rem] ${className}`}>
      <div className={`group/arc relative h-full w-full overflow-hidden bg-haze ${animate ? 'hero-arc' : ''}`} style={{ [radiusProp]: r }}>
        <div data-parallax={parallax ? '0.08' : undefined} className={parallax ? 'absolute inset-x-0 -top-[8%] h-[116%]' : 'h-full w-full'}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            priority={priority}
            sizes={sizes}
            className={`h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover/arc:scale-105 ${imgClassName}`}
          />
        </div>
      </div>
      {/* concentric brand curve */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute border-blue ${animate ? 'hero-rise' : ''}`}
        style={{
          ...pos[corner],
          ...ringBorders[corner],
          borderStyle: 'solid',
          width: `calc(${r} + 1rem)`,
          height: `calc(${r} + 1rem)`,
          [radiusProp]: `calc(${r} + 1rem)`,
          ['--d' as string]: '700ms',
        }}
      />
    </div>
  );
}

/** Dotted cyan route with a start ring and end node. Horizontal by default. */
export function RouteDots({ className = '', vertical = false }: { className?: string; vertical?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`block ${className}`}
      style={{
        backgroundImage: 'radial-gradient(circle, var(--color-cyan) 1.4px, transparent 1.9px)',
        backgroundSize: vertical ? '4px 9px' : '9px 4px',
        backgroundRepeat: vertical ? 'repeat-y' : 'repeat-x',
        backgroundPosition: 'center',
      }}
    />
  );
}

/**
 * Abstract route artwork for the partnerships section. Deliberately has no
 * map, no marked offices, no country names and no counts.
 */
export function NetworkArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 520" fill="none" className={className} aria-hidden="true" focusable="false">
      <g stroke="#fff" strokeOpacity="0.12" strokeWidth="1.5">
        <circle cx="430" cy="300" r="250" />
        <circle cx="430" cy="300" r="175" />
        <circle cx="200" cy="420" r="150" />
      </g>
      <g className="march" stroke="#4cc0ee" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="0.1 9">
        <path d="M70 420C150 250 300 170 470 130" />
        <path d="M70 420C220 380 360 360 560 300" />
        <path d="M200 250c90 40 170 120 220 210" />
      </g>
      <g>
        <circle className="pulse-ring" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} cx="70" cy="420" r="9" stroke="#4cc0ee" strokeWidth="2" />
        <circle cx="70" cy="420" r="9" stroke="#4cc0ee" strokeWidth="2.5" />
        <circle cx="70" cy="420" r="3.5" fill="#4cc0ee" />
        <circle className="pulse-ring" style={{ transformBox: 'fill-box', transformOrigin: 'center', animationDelay: '0.8s' }} cx="470" cy="130" r="6" stroke="#fff" strokeWidth="1.5" />
        <circle cx="470" cy="130" r="6" fill="#fff" />
        <circle className="pulse-ring" style={{ transformBox: 'fill-box', transformOrigin: 'center', animationDelay: '1.6s' }} cx="560" cy="300" r="6" stroke="#fff" strokeWidth="1.5" />
        <circle cx="560" cy="300" r="6" fill="#fff" />
        <circle cx="420" cy="460" r="6" fill="#fff" />
        <circle cx="200" cy="250" r="4.5" fill="#4cc0ee" />
      </g>
    </svg>
  );
}
