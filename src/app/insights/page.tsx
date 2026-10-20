import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { insights } from '@/content/site';

export const metadata: Metadata = { title: 'Insights', alternates: { canonical: '/insights' } };

/** Hidden (404) until reviewed articles are added to src/content/site.ts. */
export default function InsightsPage() {
  if (!insights.length) notFound();
  return (
    <>
      <PageHero title="Insights" intro="Practical notes on moving cargo." />
      <section className="py-14 md:py-20">
        <ul className="container-x grid gap-8 md:grid-cols-3">
          {insights.map((a, i) => (
            <li key={a.slug} data-reveal="rise" data-spot style={{ ['--d' as string]: `${(i % 3) * 110}ms` }} className="spot-card relative rounded-2xl border border-line bg-white p-6">
              <h2 className="font-display text-[1.2rem] leading-snug">
                <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0 hover:text-indigo">{a.title}</Link>
              </h2>
              <p className="mt-2 text-slate">{a.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
