import Link from 'next/link';
import type { ImageRef } from '@/content/site';
import { ArcImage } from '../Decor';
import { BlurWords } from '../Motion';

export type Crumb = { href: string; label: string };

export function PageHero({
  title,
  intro,
  image,
  crumbs,
  children,
}: {
  title: string;
  intro?: string;
  image?: ImageRef;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-white to-mist/60">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="dot-grid absolute inset-0" />
        <div data-parallax="-0.15" className="absolute -left-24 -top-10">
          <div className="bloom bloom-drift h-96 w-96 bg-cyan/20" />
        </div>
        <div className="absolute right-0 bottom-0">
          <div className="bloom bloom-drift h-72 w-[28rem] bg-blue/10 [animation-delay:-8s]" />
        </div>
      </div>
      <div className={`container-x relative grid gap-10 py-12 md:py-16 lg:gap-16 ${image ? 'lg:grid-cols-12 lg:items-center lg:py-20' : 'lg:py-24'}`}>
        <div className={image ? 'lg:col-span-6' : 'max-w-3xl'}>
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
              <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <li>
                  <Link href="/" className="link-underline relative after:absolute after:-inset-x-1.5 after:-inset-y-3 after:content-[''] hover:text-indigo">Home</Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.href} className="flex items-center gap-2">
                    <span aria-hidden="true" className="text-line">/</span>
                    <Link href={c.href} className="link-underline relative after:absolute after:-inset-x-1.5 after:-inset-y-3 after:content-[''] hover:text-indigo">{c.label}</Link>
                  </li>
                ))}
                <li className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-line">/</span>
                  <span aria-current="page" className="text-ink">{title}</span>
                </li>
              </ol>
            </nav>
          )}
          <h1 className="text-display text-indigo md:text-[clamp(2.2rem,1.4rem+2.6vw,3.5rem)] md:leading-[1.06]"><BlurWords text={title} onLoad /></h1>
          {intro && <p className="hero-rise mt-5 max-w-xl text-lead text-slate" style={{ ['--d' as string]: '350ms' }}>{intro}</p>}
          {children && <div className="hero-rise" style={{ ['--d' as string]: '500ms' }}>{children}</div>}
        </div>
        {image && (
          <div className="lg:col-span-6">
            <ArcImage image={image} corner="bl" radius="md" animate parallax priority sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[16/10] ml-4 lg:ml-0" />
          </div>
        )}
      </div>
    </section>
  );
}
