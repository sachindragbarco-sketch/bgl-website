import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { Industries } from '@/components/sections/Industries';
import { FinalCta } from '@/components/sections/FinalCta';
import { images, seo, visibleIndustries } from '@/content/site';

export const metadata: Metadata = {
  title: { absolute: seo.industries.title },
  description: seo.industries.description,
  alternates: { canonical: '/industries' },
};

export default function IndustriesPage() {
  const industries = visibleIndustries();
  if (!industries.length) notFound();
  return (
    <>
      <PageHero
        title="Industries"
        intro="Different goods bring different paperwork, timing and handling questions. These are examples of the sectors we can support."
        image={images.industriesWarehouse}
      />
      <Industries industries={industries} withHeader={false} />
      <FinalCta title="Moving cargo for a sector not listed here?" body="Tell us what it is and where it needs to go. We will let you know how we can help." />
    </>
  );
}
