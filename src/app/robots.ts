import type { MetadataRoute } from 'next';
import { isReview, siteUrl } from '@/content/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // The review build blocks all crawlers; the live build allows them.
  if (isReview) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return { rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }], sitemap: `${siteUrl}/sitemap.xml` };
}
