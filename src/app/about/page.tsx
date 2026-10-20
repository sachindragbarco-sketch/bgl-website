import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { Approach } from '@/components/sections/Approach';
import { FinalCta } from '@/components/sections/FinalCta';
import { about, isVisible } from '@/content/site';
import { BlurWords } from '@/components/Motion';

export const metadata: Metadata = {
  title: 'About BGL',
  description: 'Barco Global Logistics (Pvt) Ltd helps businesses plan how their goods move, compare the options and coordinate the details.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  if (!isVisible(about)) notFound();
  return (
    <>
      <PageHero title={about.title} intro={about.intro} image={about.image} />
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
      <Approach />
      <FinalCta />
    </>
  );
}
