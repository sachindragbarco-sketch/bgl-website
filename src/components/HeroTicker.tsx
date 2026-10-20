'use client';

import { useEffect, useState } from 'react';
import type { IconName } from '@/content/site';
import { Icon } from './Icon';

/** Glass card over the hero photo that cycles through the service names. */
export function HeroTicker({ items }: { items: { title: string; icon: IconName }[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (items.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % items.length), 2800);
    return () => window.clearInterval(id);
  }, [items.length]);

  if (!items.length) return null;
  return (
    <div className="glass flex items-center gap-4 rounded-2xl px-4 py-3.5 pr-6">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo to-blue text-white">
        <span aria-hidden="true" className="pulse-ring absolute inset-0 rounded-xl border-2 border-cyan" />
        {items.map((s, n) => (
          <span key={s.title} className={`absolute transition-all duration-500 ${n === i ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
            <Icon name={s.icon} className="h-6 w-6" />
          </span>
        ))}
      </span>
      <div className="min-w-0">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-blue">We coordinate</p>
        <div className="relative h-6 overflow-hidden">
          {items.map((s, n) => (
            <p
              key={s.title}
              aria-hidden={n !== i}
              className={`absolute inset-x-0 truncate font-display text-[1rem] font-semibold text-ink transition-all duration-500 ease-[var(--ease-out-soft)] ${
                n === i ? 'translate-y-0 opacity-100 blur-0' : n === (i - 1 + items.length) % items.length ? '-translate-y-full opacity-0 blur-sm' : 'translate-y-full opacity-0 blur-sm'
              }`}
            >
              {s.title}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
