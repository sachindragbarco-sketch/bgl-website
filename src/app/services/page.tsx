import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { FinalCta } from '@/components/sections/FinalCta';
import { images, seo, visibleServices } from '@/content/site';

export const metadata: Metadata = {
  title: { absolute: seo.services.title },
  description: seo.services.description,
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  const services = visibleServices();
  if (!services.length) notFound();
  return (
    <>
      <PageHero
        title="Services"
        intro="Each service can be arranged on its own or combined into a single plan, so one team keeps the whole journey in view."
        image={images.portShip}
      />
      <ServicesGrid services={services} showHeader={false} />
      <FinalCta
        title="Not sure where to start?"
        body="Tell us about the cargo, route and timing and we will identify the relevant services."
        cta="Describe your shipment"
      />
    </>
  );
}
