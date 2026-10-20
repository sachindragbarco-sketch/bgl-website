import type { MetadataRoute } from 'next';
import { about, insights, isReview, isVisible, network, privacy, siteUrl, visibleIndustries, visibleServices } from '@/content/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/contact'];
  if (visibleServices().length) paths.push('/services', ...visibleServices().map((s) => `/services/${s.slug}`));
  if (visibleIndustries().length) paths.push('/industries');
  if (isVisible(network)) paths.push('/global-network');
  if (isVisible(about)) paths.push('/about');
  if (insights.length) paths.push('/insights', ...insights.map((a) => `/insights/${a.slug}`));
  if (isReview || privacy.approved) paths.push('/privacy');
  return paths.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}
