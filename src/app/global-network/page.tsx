import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { PartnerRoutes } from '@/components/sections/PartnerRoutes';
import { FinalCta } from '@/components/sections/FinalCta';
import { isVisible, network, partnerHref, quoteHref } from '@/content/site';
import { ButtonLink } from '@/components/Button';
import { BlurWords } from '@/components/Motion';

export const metadata: Metadata = {
  title: 'Global network',
  description: 'How Barco Global Logistics works with overseas freight-forwarding partners, and how to start a partnership conversation.',
  alternates: { canonical: '/global-network' },
};

export default function NetworkPage() {
  if (!isVisible(network)) notFound();
  return (
    <>
      <PageHero title={network.title} intro={network.intro}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={partnerHref} arrow>Start a partnership enquiry</ButtonLink>
          <ButtonLink href={quoteHref()} variant="secondary">Request a quote</ButtonLink>
        </div>
      </PageHero>
      <section className="relative overflow-hidden py-16 md:py-24" aria-label="Our partner approach">
        <div aria-hidden="true" data-parallax="-0.12" className="pointer-events-none absolute left-1/2 top-0">
          <div className="bloom bloom-drift h-80 w-[36rem] -translate-x-1/2 bg-blue/10" />
        </div>
        <div className="container-x relative grid gap-6 md:grid-cols-3">
          {network.sections.map((s, i) => (
            <div key={s.title} data-reveal="rise" data-spot data-tilt="5" style={{ ['--d' as string]: `${i * 130}ms` }} className="spot-card group relative overflow-hidden rounded-2xl border border-line bg-white p-7 md:p-8">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-indigo via-blue to-cyan" />
              <span aria-hidden="true" className="icon-pop mb-5 inline-grid h-11 w-11 place-items-center rounded-xl bg-haze font-display text-sm font-semibold text-indigo transition-colors group-hover:bg-indigo group-hover:text-white">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="font-display text-[1.28rem] leading-snug text-ink">{s.title}</h2>
              <p className="mt-3 text-slate">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
      <PartnerRoutes />
      <FinalCta title="Ready to talk about a partnership?" body="Tell us about your company, the services you offer and the trade lanes you cover." cta="Start a partnership enquiry" href={partnerHref} />
    </>
  );
}
