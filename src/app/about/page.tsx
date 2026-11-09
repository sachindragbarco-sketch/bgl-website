import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { FinalCta } from '@/components/sections/FinalCta';
import { about, approach, isVisible, seo } from '@/content/site';
import Link from 'next/link';
import { BlurWords } from '@/components/Motion';

export const metadata: Metadata = {
  title: { absolute: seo.about.title },
  description: seo.about.description,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  if (!isVisible(about)) notFound();
  return (
    <>
      <PageHero title={about.title} intro={about.intro} image={about.image} />
      {about.facts.length > 0 && (
        <section className="border-b border-line bg-mist/60 py-10" aria-labelledby="facts-title">
          <div className="container-x">
            <h2 id="facts-title" className="text-title text-indigo">BGL at a glance</h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {about.facts.map((f) => (
                <div key={f.label} data-reveal="rise">
                  <dt className="text-[0.82rem] font-semibold uppercase tracking-[0.08em] text-slate">{f.label}</dt>
                  <dd className="mt-1 font-display text-[1.15rem] text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}
      <section className="relative overflow-hidden py-16 md:py-24" aria-label="About the company">
        <div aria-hidden="true" data-parallax="-0.12" className="pointer-events-none absolute -right-32 top-0">
          <div className="bloom bloom-drift h-96 w-96 bg-cyan/15" />
        </div>
        <div className="container-x relative grid gap-12 md:grid-cols-2 md:gap-16">
          {about.sections.map((s, i) => (
            <div key={s.title} data-reveal="rise" style={{ ['--d' as string]: `${i * 150}ms` }} className="relative pl-6">
              <span aria-hidden="true" className="absolute left-0 top-1 h-[calc(100%-0.25rem)] w-[3px] rounded-full bg-gradient-to-b from-indigo via-blue to-cyan" />
              <h2 className="text-title text-indigo"><BlurWords text={s.title} /></h2>
              <p className="mt-4 max-w-xl text-lead text-slate">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="relative overflow-hidden border-t border-line bg-gradient-to-b from-white to-mist/70 py-16 md:py-24" aria-labelledby="principles-title">
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <h2 id="principles-title" className="text-display text-indigo"><BlurWords text={about.principlesTitle} /></h2>
          <dl className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.principles.map((p, i) => (
              <div key={p.title} data-reveal="rise" data-spot data-tilt="5" style={{ ['--d' as string]: `${i * 110}ms` }} className="spot-card group rounded-2xl border border-line bg-white/80 p-6 md:p-7">
                <span aria-hidden="true" className="icon-pop mb-5 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-indigo to-blue font-display text-sm font-semibold text-white">{String(i + 1).padStart(2, '0')}</span>
                <dt className="font-display text-[1.28rem] text-ink">{p.title}</dt>
                <dd className="mt-3 text-slate">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {isVisible(approach) && (
        <section className="py-14 md:py-16" aria-label="Our approach">
          <div className="container-x" data-reveal="rise">
            <p className="max-w-3xl text-lead text-ink">{approach.summary}</p>
            <Link href="/#approach-title" className="link-underline mt-3 inline-flex min-h-11 items-center font-medium text-blue hover:text-indigo">
              See the three steps
            </Link>
          </div>
        </section>
      )}
      <FinalCta />
    </>
  );
}
