'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { NavItem } from '@/content/site';
import { company, contact, telHref } from '@/content/site';
import { LOCKUP, SYMBOL } from './Logo';

const isActive = (path: string, href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`));

function ServicesMenu({ item, services, pathname, active }: { item: NavItem; services: NavItem[]; pathname: string; active: boolean }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);

  // Close on route change.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <li
      ref={root}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link
          href={item.href}
          aria-current={pathname === item.href ? 'page' : undefined}
          className={`group/nav relative inline-flex min-h-11 items-center pl-3 pr-1 text-[0.95rem] font-medium transition-colors hover:text-indigo ${
            active ? 'text-indigo' : 'text-ink/80'
          }`}
        >
          {item.label}
          <span
            aria-hidden="true"
            className={`absolute bottom-1.5 left-3 right-1 h-0.5 origin-left rounded-full bg-gradient-to-r from-blue to-cyan transition-transform duration-500 ease-[var(--ease-out-soft)] ${
              active || open ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
            }`}
          />
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="services-menu"
          aria-label={`${item.label} menu`}
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex min-h-11 items-center pr-2 transition-colors hover:text-indigo ${active ? 'text-indigo' : 'text-ink/60'}`}
        >
          <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 8l5 5 5-5" />
          </svg>
        </button>
      </div>
      {/* pt-2 bridges the gap so the menu stays open while the pointer moves into it. */}
      <div id="services-menu" hidden={!open} className="absolute left-0 top-full z-10 min-w-72 pt-2">
        <ul className="dropdown-in glass rounded-xl p-2">
          {services.map((s, i) => {
            const current = pathname === s.href;
            return (
              <li key={s.href}>
                <Link
                  href={s.href}
                  aria-current={current ? 'page' : undefined}
                  style={{ ['--i' as string]: i }}
                  className={`dropdown-item group/item flex min-h-11 items-center justify-between gap-4 rounded-lg px-3 text-[0.95rem] transition-colors hover:bg-gradient-to-r hover:from-indigo/8 hover:to-cyan/10 hover:text-indigo ${
                    current ? 'font-medium text-indigo' : 'text-ink/80'
                  }`}
                >
                  {s.label}
                  <svg viewBox="0 0 20 20" className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 10h12M11 5l5 5-5 5" />
                  </svg>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

export function Header({ items, services, quoteHref, reviewBar }: { items: NavItem[]; services: NavItem[]; quoteHref: string; reviewBar: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  const close = useCallback(() => {
    setOpen(false);
    menuButton.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    const first = panel.current?.querySelector<HTMLElement>('a, button');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab' || !panel.current) return;
      const focusables = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      if (!focusables.length) return;
      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[70] rounded-md bg-indigo px-4 py-3 font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header className={`site-header fixed inset-x-0 top-0 z-50 ${compact ? 'bg-white/80 shadow-[0_1px_0_var(--color-line),0_8px_24px_-16px_rgb(16_24_40/0.25)] backdrop-blur-xl backdrop-saturate-150' : 'bg-white shadow-[0_1px_0_var(--color-line)]'}`}>
        {reviewBar}
        <div className={`container-x flex items-center justify-between gap-6 transition-[padding] duration-300 ${compact ? 'py-3' : 'py-3 lg:py-4'}`}>
          <Link href="/" className="relative block shrink-0" aria-label={`${company.legalName}, home`}>
            {/* Full lockup at rest (≥120px wide keeps the name line legible); symbol once scrolled. */}
            <span
              className={`relative block transition-[width,height] duration-300 ease-[var(--ease-out-soft)] ${
                compact ? 'h-10 w-[58px]' : 'h-[98px] w-[120px] lg:h-[104px] lg:w-[128px]'
              }`}
            >
              <Image
                src="/brand/bgl-lockup-full-colour.png"
                alt=""
                width={LOCKUP.w}
                height={LOCKUP.h}
                priority
                sizes="128px"
                className={`absolute left-0 top-0 h-full w-auto transition-opacity duration-200 ${compact ? 'opacity-0' : 'opacity-100'}`}
              />
              <Image
                src="/brand/bgl-symbol-full-colour.png"
                alt=""
                width={SYMBOL.w}
                height={SYMBOL.h}
                sizes="58px"
                className={`absolute left-0 top-0 h-full w-auto transition-opacity duration-200 ${compact ? 'opacity-100' : 'opacity-0'}`}
              />
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {items.map((item) => {
                const active = isActive(pathname, item.href);
                if (item.href === '/services' && services.length > 0) {
                  return <ServicesMenu key={item.href} item={item} services={services} pathname={pathname} active={active} />;
                }
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`group/nav relative inline-flex min-h-11 items-center px-3 text-[0.95rem] font-medium transition-colors hover:text-indigo ${
                        active ? 'text-indigo' : 'text-ink/80'
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3 bottom-1.5 h-0.5 origin-left rounded-full bg-gradient-to-r from-blue to-cyan transition-transform duration-500 ease-[var(--ease-out-soft)] ${
                          active ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={quoteHref}
              className="hidden min-h-11 items-center rounded-md bg-indigo px-5 text-[0.95rem] font-medium text-white transition-colors hover:bg-indigo-deep sm:inline-flex"
            >
              Request a Quote
            </Link>
            <button
              ref={menuButton}
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-line px-3 text-[0.95rem] font-medium text-indigo lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M3 6h14M3 10h14M3 14h14" />
              </svg>
              Menu
            </button>
          </div>
        </div>
      </header>
      {/* Reserves the header's resting height so content never sits beneath it. */}
      <div aria-hidden="true" className={reviewBar ? 'h-[154px] lg:h-[168px]' : 'h-[122px] lg:h-[136px]'} />

      {open && (
        <div
          id="mobile-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white lg:hidden"
        >
          <div className="container-x flex items-center justify-between py-3 shadow-[0_1px_0_var(--color-line)]">
            <Link href="/" className="block" aria-label={`${company.legalName}, home`} onClick={() => setOpen(false)}>
              <Image src="/brand/bgl-symbol-full-colour.png" alt="" width={SYMBOL.w} height={SYMBOL.h} className="h-10 w-auto" />
            </Link>
            <button
              type="button"
              onClick={close}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-line px-3 text-[0.95rem] font-medium text-indigo"
            >
              <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
              Close
            </button>
          </div>
          <nav aria-label="Main" className="container-x flex-1 py-6">
            <ul className="divide-y divide-line border-y border-line">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                    className="flex min-h-14 items-center font-display text-xl font-semibold text-indigo"
                  >
                    {item.label}
                  </Link>
                  {item.href === '/services' && services.length > 0 && (
                    <ul className="-mt-1 mb-4 grid gap-1 pl-4">
                      {services.map((s) => (
                        <li key={s.href}>
                          <Link href={s.href} aria-current={pathname === s.href ? 'page' : undefined} className="flex min-h-11 items-center text-[0.98rem] text-slate hover:text-indigo">
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <Link href={quoteHref} className="mt-8 flex min-h-12 items-center justify-center rounded-md bg-indigo px-5 font-medium text-white">
              Request a Quote
            </Link>
            {contact.phones[0] && (
              <a href={telHref(contact.phones[0].number)} className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-md border border-line px-5 font-medium text-indigo">
                <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                  <path d="M4.5 3h3l1.5 4-2 1.3a9 9 0 0 0 4.7 4.7L13 11l4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A13.5 13.5 0 0 1 3 4.6 1.5 1.5 0 0 1 4.5 3Z" />
                </svg>
                Call {contact.phones[0].number}
              </a>
            )}
          </nav>
        </div>
      )}
    </>
  );
}
