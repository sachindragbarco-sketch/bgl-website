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
  if (contact.emails.length) data.email = contact.emails[0];
  if (contact.phones.length) data.telephone = contact.phones[0].number;
  if (contact.address.length) {
    data.address = {
      '@type': 'PostalAddress',
      streetAddress: contact.address.slice(1, 3).join(', '),
      addressLocality: 'Colombo 02',
      addressCountry: 'LK',
    };
  }
  const sameAs = Object.values(contact.social).filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
