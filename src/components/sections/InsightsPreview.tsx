import Link from 'next/link';
import { insights } from '@/content/site';

/** Renders only once reviewed articles exist in src/content/site.ts. */
export function InsightsPreview() {
  if (!insights.length) return null;
  return (
    <section className="py-20 md:py-28" aria-labelledby="insights-title">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <h2 id="insights-title" className="text-display text-indigo">Insights</h2>
          <Link href="/insights" className="link-underline inline-flex min-h-11 items-center font-medium text-blue">All insights</Link>
        </div>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {insights.slice(0, 3).map((a, i) => (
            <li key={a.slug} data-reveal="rise" data-spot style={{ ['--d' as string]: `${i * 110}ms` }} className="spot-card relative rounded-2xl border border-line bg-white p-6">
              <p className="text-sm text-slate"><time dateTime={a.date}>{new Date(a.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time></p>
              <h3 className="mt-2 font-display text-[1.2rem] leading-snug text-ink">
                <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0 hover:text-indigo">{a.title}</Link>
              </h3>
              <p className="mt-2 text-slate">{a.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
