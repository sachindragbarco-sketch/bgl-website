import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/sections/PageHero';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { Approach } from '@/components/sections/Approach';
import { FinalCta } from '@/components/sections/FinalCta';
import { images, visibleServices } from '@/content/site';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Ocean freight, air freight, customs documentation, land transport and warehousing, coordinated into one plan for your shipment.',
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
      <Approach />
      <FinalCta />
    </>
  );
}
