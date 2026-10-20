import Link from 'next/link';
import { home, isVisible, network, partnerHref, quoteHref } from '@/content/site';
import { ButtonLink } from '../Button';
import { NetworkArt } from '../Decor';
import { BlurWords } from '../Motion';

export function PartnerRoutes() {
  const c = home.network;
  return (
    <section className="on-dark grain relative overflow-hidden bg-gradient-to-br from-indigo-night via-indigo to-indigo-deep text-white" aria-labelledby="network-title">
      {/* aurora */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div data-parallax="-0.18" className="absolute -left-40 -top-40">
          <div className="bloom bloom-drift h-[34rem] w-[34rem] bg-blue/50" />
        </div>
        <div data-parallax="0.12" className="absolute right-[-10rem] bottom-[-12rem]">
          <div className="bloom bloom-drift h-[30rem] w-[40rem] bg-cyan/30 [animation-delay:-7s]" />
        </div>
      </div>
      <div className="container-x relative grid items-center gap-10 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="max-w-xl">
            <h2 id="network-title" className="text-display"><BlurWords text={c.title} /></h2>
            <p data-reveal="rise" style={{ ['--d' as string]: '200ms' }} className="mt-4 text-lead text-white/80">{c.intro}</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <div data-reveal="rise" data-spot style={{ ['--d' as string]: '150ms' }} className="spot-card glass-dark rounded-2xl p-7 md:p-8">
              <h3 className="font-display text-title">{c.customer.title}</h3>
              <p className="mt-3 text-white/80">{c.customer.body}</p>
              <ButtonLink href={quoteHref()} variant="light" className="mt-7">{c.customer.cta}</ButtonLink>
            </div>
            <div data-reveal="rise" data-spot style={{ ['--d' as string]: '300ms' }} className="spot-card glass-dark rounded-2xl p-7 md:p-8">
              <h3 className="font-display text-title">{c.partner.title}</h3>
              <p className="mt-3 text-white/80">{c.partner.body}</p>
              <ButtonLink href={partnerHref} variant="ghost-light" className="mt-7">{c.partner.cta}</ButtonLink>
            </div>
          </div>
          {isVisible(network) && (
            <Link href="/global-network" className="link-underline mt-4 inline-flex min-h-11 items-center font-medium text-cyan hover:text-white">
              How we work with partners
            </Link>
          )}
        </div>
        <div className="relative hidden lg:col-span-5 lg:block">
          <div data-reveal="scale">
            <div data-parallax="-0.1">
              <NetworkArt className="pointer-events-none h-auto w-[118%] max-w-none overflow-visible" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
