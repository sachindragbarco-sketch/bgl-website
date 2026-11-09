import Link from 'next/link';
import { company, contact, isReview, navItems, quoteHref, visibleServices } from '@/content/site';
import { Lockup } from './Logo';
import { ButtonLink } from './Button';

export function Footer() {
  const services = visibleServices();
  const nav = navItems().filter((n) => n.href !== '/services' && n.href !== '/');
  const year = new Date().getFullYear();
  const hasContact = contact.phone || contact.email || contact.whatsapp || contact.address;

  return (
    <footer className="on-dark grain relative overflow-hidden bg-indigo-night text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
      <div aria-hidden="true" className="bloom bloom-drift -right-40 -top-40 h-[28rem] w-[28rem] bg-blue/30" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Link href="/" aria-label={`${company.legalName}, home`} className="inline-block">
            <Lockup variant="white-reversed" width={144} />
          </Link>
        </div>

        {services.length > 0 && (
          <nav aria-label="Services" className="md:col-span-3">
            <h2 className="font-display text-base text-white">Services</h2>
            <ul className="mt-4 grid gap-1">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="inline-flex min-h-10 items-center text-[0.95rem] text-white/75 hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <nav aria-label="Company" className="md:col-span-2">
          <h2 className="font-display text-base text-white">Company</h2>
          <ul className="mt-4 grid gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-10 items-center text-[0.95rem] text-white/75 hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="inline-flex min-h-10 items-center text-[0.95rem] text-white/75 hover:text-white">
                Privacy notice
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-display text-base text-white">Get in touch</h2>
          {hasContact ? (
            <ul className="mt-4 grid gap-2 text-[0.95rem] text-white/80">
              {contact.phone && (
                <li>
                  <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} className="link-underline hover:text-white">{contact.phone}</a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="link-underline hover:text-white">{contact.email}</a>
                </li>
              )}
              {contact.whatsapp && (
                <li>
                  <a href={`https://wa.me/${contact.whatsapp}`} className="link-underline hover:text-white" rel="noopener" target="_blank">WhatsApp</a>
                </li>
              )}
              {contact.address && <li className="not-italic">{contact.address}</li>}
            </ul>
          ) : (
            <p className="mt-4 text-[0.95rem] text-white/75">Tell us about your shipment or partnership and the team will respond.</p>
          )}
          <ButtonLink href={quoteHref()} variant="light" className="mt-6">Request a Quote</ButtonLink>
        </div>
      </div>
      <div className="relative border-t border-white/12">
        <div className="container-x flex flex-col gap-2 py-6 text-[0.82rem] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {year} {company.legalName}</p>
          {isReview && <p>Photography is illustrative.</p>}
        </div>
      </div>
    </footer>
  );
}
