import Link from 'next/link';
import { home, quoteHref, type Service } from '@/content/site';
import { ArrowIcon, Icon } from '../Icon';
import { ButtonLink } from '../Button';
import { BlurWords } from '../Motion';

export function ServicesGrid({ services, headingLevel = 2, showHeader = true }: { services: Service[]; headingLevel?: 2 | 3; showHeader?: boolean }) {
  if (!services.length) return null;
  const H = headingLevel === 2 ? 'h3' : 'h4';
  const c = home.services;
  return (
    <section className={showHeader ? 'border-t border-line py-20 md:py-28' : 'py-14 md:py-20'} aria-labelledby={showHeader ? 'services-title' : undefined} aria-label={showHeader ? undefined : 'Services'}>
      <div className="container-x">
        {showHeader && (
          <div className="mb-12 grid gap-4 md:grid-cols-12 md:items-end">
            <h2 id="services-title" className="text-display text-indigo md:col-span-6"><BlurWords text={c.title} /></h2>
            <div data-reveal="rise" style={{ ['--d' as string]: '200ms' }} className="md:col-span-6 md:flex md:flex-col md:items-end md:text-right">
              <p className="max-w-md text-lead text-slate">{c.intro}</p>
              <Link href="/services" className="link-underline mt-3 inline-flex min-h-11 items-center font-medium text-blue hover:text-indigo">
                All services
              </Link>
            </div>
          </div>
        )}
        <ul className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li
              key={s.slug}
              data-reveal="rise"
              data-spot
              style={{ ['--d' as string]: `${(i % 3) * 110}ms` }}
              className="spot-card group relative flex flex-col border-b border-r border-line bg-white p-7 md:p-9"
            >
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-haze to-mist ring-1 ring-line transition-all duration-500 group-hover:from-indigo group-hover:to-blue group-hover:ring-transparent">
                <Icon name={s.icon} className="icon-pop h-8 w-8 text-indigo group-hover:text-white" />
              </span>
              <H className="mt-8 font-display text-[1.28rem] leading-snug text-ink">
                <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-blue focus-visible:after:-outline-offset-4">
                  {s.title}
                </Link>
              </H>
              <p className="mt-3 flex-1 text-slate">{s.summary}</p>
              <span aria-hidden="true" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-blue">
                View service
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </li>
          ))}
          <li data-reveal="rise" style={{ ['--d' as string]: `${(services.length % 3) * 110}ms` }} className="on-dark relative flex flex-col justify-between overflow-hidden border-b border-r border-line bg-gradient-to-br from-indigo via-indigo-deep to-blue p-7 text-white md:p-9">
            <div aria-hidden="true" className="bloom bloom-drift -right-16 -top-16 h-56 w-56 bg-cyan/40" />
            <div className="relative">
              <H className="font-display text-[1.28rem] leading-snug">{c.helpTitle}</H>
              <p className="mt-3 text-white/80">{c.helpBody}</p>
            </div>
            <ButtonLink href={quoteHref()} variant="light" arrow className="relative mt-8 self-start">{c.helpCta}</ButtonLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
