import type { Metadata, Viewport } from 'next';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/montserrat/600.css';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ReviewBar } from '@/components/ReviewBar';
import { OrganizationJsonLd } from '@/components/JsonLd';
import { MotionLayer } from '@/components/Motion';
import { MotionBoot } from '@/components/MotionBoot';
import { company, isReview, navItems, quoteHref, siteUrl, visibleServices } from '@/content/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.legalName} | Freight and logistics`,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  applicationName: company.name,
  openGraph: {
    type: 'website',
    siteName: company.legalName,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: company.legalName }],
  },
  // The review build must never be indexed.
  robots: isReview ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const services = visibleServices().map((s) => ({ href: `/services/${s.slug}`, label: s.title }));
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <MotionBoot />
        <OrganizationJsonLd />
      </head>
      <body>
        <MotionLayer />
        <Header items={navItems()} services={services} quoteHref={quoteHref()} reviewBar={isReview ? <ReviewBar /> : null} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
