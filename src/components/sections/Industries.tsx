import Link from 'next/link';
import { home, type Industry } from '@/content/site';
import { Icon } from '../Icon';
import { BlurWords } from '../Motion';

export function Industries({ industries, withHeader = true }: { industries: Industry[]; withHeader?: boolean }) {
  if (!industries.length) return null;
  const c = home.industries;
  return (
    <section className={withHeader ? 'py-20 md:py-28' : 'py-14 md:py-20'} aria-labelledby={withHeader ? 'industries-title' : undefined} aria-label={withHeader ? undefined : 'Sectors'}>
      <div className={`container-x ${withHeader ? 'grid gap-12 lg:grid-cols-12' : ''}`}>
        {withHeader && (
          <div className="lg:col-span-4">
            <h2 id="industries-title" className="text-display text-indigo"><BlurWords text={c.title} /></h2>
            <p data-reveal="rise" style={{ ['--d' as string]: '200ms' }} className="mt-4 max-w-sm text-lead text-slate">{c.intro}</p>
            <Link href="/industries" className="link-underline mt-5 inline-flex min-h-11 items-center font-medium text-blue hover:text-indigo">
              About these sectors
            </Link>
          </div>
        )}
        <ul className={`grid gap-x-10 sm:grid-cols-2 ${withHeader ? 'lg:col-span-8' : 'lg:grid-cols-3'}`}>
          {industries.map((ind, i) => (
            <li
              key={ind.slug}
              data-reveal="rise"
              style={{ ['--d' as string]: `${i * 90}ms` }}
              className="row-sweep group flex gap-5 border-t border-line px-3 py-7 transition-[padding] duration-500 ease-[var(--ease-out-soft)] hover:pl-5"
            >
              <Icon name={ind.icon} className="icon-pop h-8 w-8 shrink-0 text-blue group-hover:text-indigo" />
              <div>
                <h3 className="font-display text-[1.12rem] leading-snug text-ink">{ind.title}</h3>
                <p className="mt-1.5 text-[0.97rem] text-slate">{ind.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
