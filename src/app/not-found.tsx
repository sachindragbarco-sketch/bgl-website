import { ButtonLink } from '@/components/Button';
import { BlurWords } from '@/components/Motion';

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="dot-grid absolute inset-0" />
        <div className="bloom bloom-drift -left-20 top-0 h-96 w-96 bg-cyan/20" />
      </div>
      <div className="container-x relative max-w-2xl">
        <h1 className="text-display text-indigo"><BlurWords text="This page could not be found" onLoad /></h1>
        <p className="hero-rise mt-5 text-lead text-slate" style={{ ['--d' as string]: '400ms' }}>The link may be out of date. Use the menu, or go back to the home page.</p>
        <div className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ ['--d' as string]: '550ms' }}>
          <ButtonLink href="/" arrow>Go to the home page</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
