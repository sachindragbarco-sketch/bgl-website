import { home, quoteHref } from '@/content/site';
import { ButtonLink } from '../Button';
import { BlurWords } from '../Motion';

export function FinalCta({ title = home.finalCta.title, body = home.finalCta.body, cta = home.finalCta.cta, href = quoteHref() }: { title?: string; body?: string; cta?: string; href?: string }) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-gradient-to-br from-white via-mist to-haze py-20 md:py-28" aria-labelledby="final-cta-title">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" data-parallax="-0.14" className="pointer-events-none absolute left-1/3 top-0">
        <div className="bloom bloom-drift h-96 w-96 bg-cyan/25" />
      </div>
      {/* cropped brand curves at the right edge */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 max-md:hidden">
      <svg data-parallax="0.08" data-parallax-rotate="0.06" className="h-full w-full" viewBox="0 0 400 400" fill="none" aria-hidden="true" focusable="false">
        <circle cx="200" cy="200" r="198" stroke="var(--color-haze)" strokeWidth="2" />
        <circle cx="200" cy="200" r="140" stroke="var(--color-haze)" strokeWidth="2" />
        <path d="M2 200A198 198 0 0 1 200 2" stroke="var(--color-cyan)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0.1 9" />
        <path d="M398 200A198 198 0 0 1 200 398" stroke="var(--color-blue)" strokeWidth="2" strokeLinecap="round" />
      </svg>
      </div>
      <div className="container-x relative">
        <h2 id="final-cta-title" className="max-w-3xl text-[clamp(2.1rem,1.3rem+3vw,3.9rem)] leading-[1.06] tracking-[-0.022em] text-indigo"><BlurWords text={title} /></h2>
        <p data-reveal="rise" style={{ ['--d' as string]: '250ms' }} className="mt-5 max-w-xl text-lead text-slate">{body}</p>
        <div data-reveal="rise" style={{ ['--d' as string]: '400ms' }}>
          <ButtonLink href={href} arrow className="mt-9">{cta}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
