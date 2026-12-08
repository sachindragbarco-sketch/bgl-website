import { Hero } from '@/components/sections/Hero';
import { Intro } from '@/components/sections/Intro';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { Approach } from '@/components/sections/Approach';
import { Industries } from '@/components/sections/Industries';
import { PartnerRoutes } from '@/components/sections/PartnerRoutes';
import { FinalCta } from '@/components/sections/FinalCta';
import { InsightsPreview } from '@/components/sections/InsightsPreview';
import { HomeContact } from '@/components/sections/HomeContact';
import { visibleIndustries, visibleServices } from '@/content/site';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesGrid services={visibleServices()} />
      <Approach />
      <Industries industries={visibleIndustries()} />
      <PartnerRoutes />
      <InsightsPreview />
      <FinalCta />
      <HomeContact />
    </>
  );
}
