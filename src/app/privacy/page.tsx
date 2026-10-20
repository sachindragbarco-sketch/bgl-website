import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { isReview, privacy } from '@/content/site';
import { BlurWords } from '@/components/Motion';

export const metadata: Metadata = {
  title: 'Privacy notice',
  description: 'How Barco Global Logistics uses the information you share through this website.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  // Live site shows the notice only once BGL has approved the policy text.
  if (!isReview && !privacy.approved) notFound();
  return (
    <>
      <PageHero title={privacy.title} intro={privacy.intro} />
      <section className="py-14 md:py-20">
        <div className="container-x max-w-3xl">
          {privacy.lastUpdated && <p className="mb-10 text-sm text-slate">Last updated {privacy.lastUpdated}</p>}
          {privacy.sections.map((s) => (
            <div key={s.title} data-reveal="rise" className="mb-10">
              <h2 className="text-title text-indigo"><BlurWords text={s.title} /></h2>
              <div className="prose-bgl mt-4 text-[1.03rem] text-slate">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
