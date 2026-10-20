import Image from 'next/image';
import { company } from '@/content/site';

/** Supplied master artwork only — never retyped or redrawn. */
export const LOCKUP = { w: 813, h: 662 };
export const SYMBOL = { w: 813, h: 563 };

export function Lockup({ variant = 'full-colour', width, priority, className = '' }: { variant?: 'full-colour' | 'white-reversed'; width: number; priority?: boolean; className?: string }) {
  return (
    <Image
      src={`/brand/bgl-lockup-${variant}.png`}
      alt={company.legalName}
      width={width}
      height={Math.round((width * LOCKUP.h) / LOCKUP.w)}
      priority={priority}
      className={className}
    />
  );
}

export function SymbolMark({ variant = 'full-colour', height, className = '', alt = '' }: { variant?: 'full-colour' | 'white-reversed'; height: number; className?: string; alt?: string }) {
  return (
    <Image
      src={`/brand/bgl-symbol-${variant}.png`}
      alt={alt}
      width={Math.round((height * SYMBOL.w) / SYMBOL.h)}
      height={height}
      className={className}
    />
  );
}
