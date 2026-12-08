import Link from 'next/link';
import { company, hasContact, isReview, navItems, privacyVisible, quoteHref, visibleServices } from '@/content/site';
import { ContactDetails } from './ContactDetails';
import { Lockup } from './Logo';
import { ButtonLink } from './Button';

export function Footer() {
  const services = visibleServices();
  const nav = navItems().filter((n) => n.href !== '/services' && n.href !== '/');
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark grain relative overflow-hidden bg-indigo-night text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
      <div aria-hidden="true" className="bloom bloom-drift -right-40 -top-40 h-[28rem] w-[28rem] bg-blue/30" />
      <div className="container-x relative grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-12 md:gap-12 md:py-20">
        <div className="col-span-2 md:col-span-4">
          <Link href="/" aria-label={`${company.legalName}, home`} className="inline-block">
            <Lockup variant="white-reversed" width={144} className="h-auto w-28 md:w-36" />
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
            {privacyVisible && (
              <li>
                <Link href="/privacy" className="inline-flex min-h-10 items-center text-[0.95rem] text-white/75 hover:text-white">
                  Privacy notice
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-3">
          <h2 className="font-display text-base text-white">Get in touch</h2>
          {hasContact() ? (
            <ContactDetails dark className="mt-4 grid gap-5 text-[0.95rem]" />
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
