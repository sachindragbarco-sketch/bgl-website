'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * The page's motion layer. One component, mounted once in the root layout:
 *
 *  - reveals   adds `.is-in` to every `[data-reveal]` and `.bw` the first time
 *              it scrolls into view, then stops watching it (one-shot).
 *  - parallax  one rAF loop moves `[data-parallax="<speed>"]` by writing a
 *              `--py` custom property. It measures the parent, never the
 *              element itself, so its own offset can't feed back into it.
 *  - pointer   `[data-spot]` gets `--mx/--my` (spotlight gradients) and
 *              `[data-tilt]` gets `--rx/--ry` (3D tilt), fine pointers only.
 *  - progress  the gradient bar under the header tracks page scroll.
 *
 * Nothing here goes through React state, so scrolling never re-renders.
 * The hidden "before" states only apply under `html.motion`, which an inline
 * script sets before first paint — without JS, everything is simply visible.
 */
export function MotionLayer() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  // Reveals: re-scan on every route, and pick up anything React mounts later.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = () => document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in), .bw:not(.is-in)');
    if (reduced || !('IntersectionObserver' in window)) {
      targets().forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    const watch = () => targets().forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  // Parallax + scroll progress: a single rAF loop for the whole page.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lastY = -1;
    let lastH = -1;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const y = window.scrollY;
      const vh = window.innerHeight;
      if (y === lastY && vh === lastH) return;
      lastY = y;
      lastH = vh;

      const max = document.documentElement.scrollHeight - vh;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      if (reduced) return;

      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const host = el.parentElement;
        if (!host) return;
        const r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const speed = parseFloat(el.dataset.parallax || '0.1');
        // 0 when the host is centred in the viewport; signed either side.
        const offset = r.top + r.height / 2 - vh / 2;
        let py = -offset * speed;
        // An image larger than its clipping frame may only travel within its
        // overscan, or the frame's edge shows through as an empty strip.
        const slack = (el.offsetHeight - host.clientHeight) / 2;
        if (slack > 0) py = Math.max(-slack, Math.min(slack, py));
        el.style.setProperty('--py', `${py.toFixed(1)}px`);
        if (el.dataset.parallaxRotate) {
          el.style.setProperty('--pr', `${(offset * parseFloat(el.dataset.parallaxRotate)).toFixed(2)}deg`);
        }
      });
    };
    raf = requestAnimationFrame(tick);
    // A route change swaps the content under the loop; force one fresh pass.
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  // Pointer: spotlight + tilt, delegated from the document.
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tilted: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const spot = t?.closest<HTMLElement>('[data-spot]');
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
        spot.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      if (reduced) return;
      const tilt = t?.closest<HTMLElement>('[data-tilt]') ?? null;
      if (tilted && tilted !== tilt) resetTilt(tilted);
      tilted = tilt;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const max = parseFloat(tilt.dataset.tilt || '6');
        tilt.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
        tilt.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
      }
    };
    const resetTilt = (el: HTMLElement) => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };
    const onLeave = () => {
      if (tilted) resetTilt(tilted);
      tilted = null;
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[3px]">
      <div ref={bar} className="scroll-progress h-full origin-left" style={{ transform: 'scaleX(0)' }} />
    </div>
  );
}

/**
 * Splits a heading into words that sharpen in from a blur, one after another.
 * `onLoad` plays on page load (for above-the-fold heroes) instead of on scroll.
 */
export function BlurWords({ text, delay = 0, onLoad = false, className = '' }: { text: string; delay?: number; onLoad?: boolean; className?: string }) {
  const words = text.split(' ');
  return (
    <span className={`bw ${onLoad ? 'bw-load' : ''} ${className}`} style={{ ['--d' as string]: `${delay}ms` }}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w" style={{ ['--i' as string]: i }}>
            {w}
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}
