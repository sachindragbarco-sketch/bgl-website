import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { FinalCta } from '@/components/sections/FinalCta';
import { ButtonLink } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { getService, quoteHref, visibleServices } from '@/content/site';
import { BlurWords } from '@/components/Motion';

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: { absolute: s.seoTitle }, description: s.seoDescription, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const others = visibleServices().filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero title={service.title} intro={service.intro} image={service.image} crumbs={[{ href: '/services', label: 'Services' }]}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={quoteHref(service.slug)} arrow>Request a quote for {service.title.toLowerCase()}</ButtonLink>
        </div>
      </PageHero>

      <section className="relative overflow-hidden py-16 md:py-24" aria-label={`${service.title} details`}>
        <div aria-hidden="true" data-parallax="-0.1" className="pointer-events-none absolute -left-40 top-1/3">
          <div className="bloom bloom-drift h-96 w-96 bg-cyan/12" />
        </div>
        <div className="container-x relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-title text-indigo"><BlurWords text="What we can arrange" /></h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {service.includes.map((item, i) => (
                <li key={item} data-reveal="rise" style={{ ['--d' as string]: `${i * 70}ms` }} className="row-sweep group flex gap-4 px-2 py-4 text-[1.03rem] transition-[padding] duration-500 ease-[var(--ease-out-soft)] hover:pl-4">
                  <span aria-hidden="true" className="mt-[0.6rem] h-2 w-2 shrink-0 rounded-full border-2 border-cyan transition-colors group-hover:bg-cyan" />
                  {item}
                </li>
              ))}
            </ul>
            <h2 className="mt-14 text-title text-indigo"><BlurWords text="Often used for" /></h2>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {service.goodFor.map((g, i) => (
                <li key={g} data-reveal="scale" style={{ ['--d' as string]: `${i * 60}ms` }} className="rounded-full border border-line bg-mist px-4 py-2 text-[0.95rem] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-blue/40 hover:bg-gradient-to-r hover:from-haze hover:to-white hover:text-indigo hover:shadow-[0_8px_20px_-12px_rgb(12_117_187/0.6)]">{g}</li>
              ))}
            </ul>
          </div>

          <aside data-reveal="rise" style={{ ['--d' as string]: '200ms' }} className="lg:col-span-5 lg:col-start-8" aria-labelledby="prepare-title">
            <div data-spot className="spot-card group relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-mist via-white to-haze p-7 md:p-9 lg:sticky lg:top-28">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-indigo via-blue to-cyan" />
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo to-blue text-white">
                <Icon name={service.icon} className="icon-pop h-8 w-8" />
              </span>
              <h2 id="prepare-title" className="mt-6 font-display text-[1.28rem] leading-snug text-ink">Helpful to have ready</h2>
              <p className="mt-2 text-slate">Answers to these questions help us come back with useful options sooner.</p>
              <ol className="mt-5 grid gap-3">
                {service.questions.map((q, i) => (
                  <li key={q} className="grid grid-cols-[1.75rem_1fr] text-[0.98rem]">
                    <span className="font-display font-semibold text-blue">{i + 1}.</span>
                    {q}
                  </li>
                ))}
              </ol>
              <ButtonLink href={quoteHref(service.slug)} arrow className="mt-8 w-full sm:w-auto">Request a Quote</ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-line py-14 md:py-20" aria-labelledby="other-services">
          <div className="container-x">
            <h2 id="other-services" className="text-title text-indigo"><BlurWords text="Other services" /></h2>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((o, i) => (
                <li key={o.slug} data-reveal="rise" style={{ ['--d' as string]: `${i * 90}ms` }} className="row-sweep border-t border-line">
                  <Link href={`/services/${o.slug}`} className="group flex min-h-16 items-center gap-4 px-2 py-4 font-medium text-ink hover:text-indigo">
                    <Icon name={o.icon} className="icon-pop h-7 w-7 shrink-0 text-blue" />
                    <span className="link-underline">{o.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <FinalCta title={service.cta.title} body={service.cta.body} cta={service.cta.label} href={quoteHref(service.slug)} />
    </>
  );
}
