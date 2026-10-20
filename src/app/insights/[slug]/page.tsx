import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { insights } from '@/content/site';

export const dynamicParams = false;

export function generateStaticParams() {
  // A placeholder keeps static export happy while no articles exist; it 404s.
  return insights.length ? insights.map((a) => ({ slug: a.slug })) : [{ slug: '_none' }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = insights.find((i) => i.slug === slug);
  return a ? { title: a.title, description: a.summary } : {};
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = insights.find((i) => i.slug === slug);
  if (!a) notFound();
  return (
    <>
      <PageHero title={a.title} intro={a.summary} crumbs={[{ href: '/insights', label: 'Insights' }]} />
      <article className="container-x prose-bgl max-w-3xl py-14 text-[1.05rem] text-slate md:py-20">
        {a.body.map((p) => (
          <p key={p} data-reveal="rise">{p}</p>
        ))}
      </article>
    </>
  );
}
