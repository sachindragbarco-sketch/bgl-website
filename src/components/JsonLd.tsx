import { company, contact, siteUrl } from '@/content/site';

/** Organisation structured data, built from verified fields only. */
export function OrganizationJsonLd() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.legalName,
    alternateName: [company.name, company.shortName],
    url: siteUrl,
    logo: `${siteUrl}/brand/bgl-lockup-full-colour.png`,
  };
  if (contact.email) data.email = contact.email;
  if (contact.phone) data.telephone = contact.phone;
  if (contact.address) data.address = contact.address;
  const sameAs = Object.values(contact.social).filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
