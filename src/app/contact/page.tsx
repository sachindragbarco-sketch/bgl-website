import type { Metadata } from 'next';
import { Suspense } from 'react';
import { EnquiryForm } from '@/components/EnquiryForm';
import { RouteDots } from '@/components/Decor';
import { getDeliveryStatus } from '@/lib/delivery';
import { contact, visibleServices } from '@/content/site';
import { BlurWords } from '@/components/Motion';

export const metadata: Metadata = {
  title: 'Contact and quotes',
  description: 'Request a quote, ask a question or start a partnership conversation with Barco Global Logistics.',
  alternates: { canonical: '/contact' },
};

const steps = [
  { title: 'We review your enquiry', body: 'The details you share tell us which questions to ask and which options to look at.' },
  { title: 'We get back to you', body: 'You hear from the team by email or phone, with options or any questions we need answered.' },
  { title: 'You decide', body: 'There is no obligation. If you go ahead, we coordinate the details with you.' },
];

export default function ContactPage() {
  const delivery = getDeliveryStatus();
  const services = visibleServices().map((s) => ({ slug: s.slug, title: s.title }));
  const hasContact = contact.phone || contact.email || contact.whatsapp || contact.address;

  return (
    <section className="relative overflow-hidden border-t border-line bg-gradient-to-b from-white via-white to-mist/60">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="dot-grid absolute inset-0" />
        <div data-parallax="-0.15" className="absolute -left-24 -top-10">
          <div className="bloom bloom-drift h-96 w-96 bg-cyan/20" />
        </div>
        <div className="absolute -right-20 bottom-0">
          <div className="bloom bloom-drift h-80 w-[30rem] bg-blue/10 [animation-delay:-8s]" />
        </div>
      </div>
      <div className="container-x relative grid gap-14 py-12 md:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
        <div className="lg:col-span-4">
          <h1 className="text-display text-indigo md:text-[clamp(2.2rem,1.4rem+2.6vw,3.3rem)] md:leading-[1.06]"><BlurWords text="Contact and quotes" onLoad /></h1>
          <p className="hero-rise mt-5 text-lead text-slate" style={{ ['--d' as string]: '350ms' }}>
            Tell us what you are planning to move, ask a question, or introduce your company as a partner.
          </p>

          <h2 className="hero-rise mt-12 font-display text-[1.12rem] text-ink" style={{ ['--d' as string]: '500ms' }}>What happens next</h2>
          <ol data-reveal="fade" className="relative mt-5 grid gap-6">
            <RouteDots className="route-reveal vertical absolute bottom-6 left-[0.9rem] top-6 w-1" vertical />
            {steps.map((s, i) => (
              <li key={s.title} data-reveal="rise" style={{ ['--d' as string]: `${400 + i * 200}ms` }} className="group relative grid grid-cols-[1.85rem_1fr] gap-4">
                <span aria-hidden="true" className={`relative z-10 grid h-[1.85rem] w-[1.85rem] place-items-center rounded-full text-[0.82rem] font-semibold transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110 ${i === 2 ? 'bg-gradient-to-br from-indigo to-blue text-white' : 'border-2 border-indigo bg-white text-indigo group-hover:bg-indigo group-hover:text-white'}`}>
                  {i === 2 && <span className="pulse-ring absolute inset-0 rounded-full border-2 border-cyan" />}
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-medium text-ink">{s.title}</h3>
                  <p className="mt-1 text-[0.95rem] text-slate">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          {hasContact && (
            <div data-reveal="rise" className="mt-12 border-t border-line pt-8">
              <h2 className="font-display text-[1.12rem] text-ink">Other ways to reach us</h2>
              <ul className="mt-4 grid gap-3">
                {contact.phone && (
                  <li>
                    <a className="link-underline text-blue" href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <a className="link-underline text-blue" href={`mailto:${contact.email}`}>{contact.email}</a>
                  </li>
                )}
                {contact.whatsapp && (
                  <li>
                    <a className="link-underline text-blue" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener">
                      Message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                )}
                {contact.address && <li className="text-slate">{contact.address}</li>}
                {contact.hours && <li className="text-slate">{contact.hours}</li>}
              </ul>
            </div>
          )}
        </div>

        <div id="enquiry" className="hero-rise scroll-mt-44 lg:col-span-8" style={{ ['--d' as string]: '300ms' }}>
          <div className="glass rounded-3xl p-6 md:p-10">
          <h2 className="sr-only">Enquiry form</h2>
          <Suspense fallback={null}>
            <EnquiryForm
              services={services}
              deliveryConfigured={delivery.configured}
              turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || undefined}
            />
          </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
