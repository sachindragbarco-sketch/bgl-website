import Image from 'next/image';
import { generalHref, home, quoteHref, visibleServices } from '@/content/site';
import { ButtonLink } from '../Button';
import { BlurWords } from '../Motion';
import { HeroTicker } from '../HeroTicker';

/**
 * Split hero: headline on white, photograph bleeding to the right edge. The
 * photo's lower-left corner is the large bowl curve from the symbol; a blue
 * line and a dotted cyan route run concentric to it, joining text and image.
 */
export function Hero() {
  const h = home.hero;
  const ticker = visibleServices().map((s) => ({ title: s.title, icon: s.icon }));
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      {/* drifting colour blooms + faint dotted grid behind the copy */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
        <div className="dot-grid absolute inset-0" />
        <div data-parallax="-0.15" className="absolute -left-24 top-10">
          <div className="bloom bloom-drift h-[26rem] w-[26rem] bg-cyan/25" />
        </div>
        <div data-parallax="0.1" className="absolute left-[30%] top-[55%]">
          <div className="bloom bloom-drift h-[22rem] w-[22rem] bg-blue/15 [animation-delay:-6s]" />
        </div>
        <div className="absolute -left-10 bottom-0">
          <div className="bloom bloom-drift h-[18rem] w-[30rem] bg-indigo/10 [animation-delay:-11s]" />
        </div>
      </div>
      <div className="grid lg:min-h-[min(720px,calc(100svh-168px))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* copy */}
        <div className="relative z-10 flex flex-col justify-center px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14 lg:py-20 lg:pl-[max(3.5rem,calc((100vw-82rem)/2+3.5rem))] lg:pr-12">
          <h1 id="hero-title" className="text-hero text-indigo">
            {h.title.map((line, i) => (
              <span key={line} className="block">
                <BlurWords text={line} onLoad delay={i * 220} className={i === h.title.length - 1 ? 'text-gradient pb-[0.08em]' : ''} />
              </span>
            ))}
          </h1>
          <p className="hero-rise mt-6 max-w-[34rem] text-lead text-slate" style={{ ['--d' as string]: '520ms' }}>
            {h.body}
          </p>
          <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ ['--d' as string]: '660ms' }}>
            <ButtonLink href={quoteHref()} arrow>{h.primaryCta}</ButtonLink>
            <ButtonLink href={generalHref} variant="secondary">{h.secondaryCta}</ButtonLink>
          </div>
        </div>

        {/* image */}
        <div className="relative min-h-[300px] pl-6 sm:min-h-[420px] md:pl-10 lg:min-h-0 lg:pl-0">
          <div className="hero-arc absolute inset-y-0 left-6 right-0 overflow-hidden rounded-bl-[7rem] bg-haze md:left-10 md:rounded-bl-[11rem] lg:left-0 lg:rounded-bl-[15rem]">
            <div data-parallax="0.12" className="absolute inset-x-0 -top-[10%] h-[120%]">
              <div className="ken-burns h-full w-full">
                <Image
                  src={h.image.src}
                  alt={h.image.alt}
                  width={h.image.width}
                  height={h.image.height}
                  priority
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="h-full w-full object-cover object-[45%_50%]"
                />
              </div>
            </div>
            {/* brand-tinted gradient wash over the photo */}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-indigo/45 via-blue/10 to-cyan/20 mix-blend-multiply" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-indigo-night/40 via-transparent to-transparent" />
          </div>
          {ticker.length > 0 && (
            <div className="hero-rise absolute bottom-6 right-5 z-20 md:bottom-10 md:right-10" style={{ ['--d' as string]: '1100ms' }}>
              <div data-parallax="-0.06">
                <HeroTicker items={ticker} />
              </div>
            </div>
          )}
          {/* The curved blue detail: rings concentric with the photo's corner arc. */}
          <svg
            className="pointer-events-none absolute -bottom-[14px] left-[10px] z-10 h-[126px] w-[126px] overflow-visible md:left-[26px] md:h-[190px] md:w-[190px] lg:-left-[14px] lg:h-[254px] lg:w-[254px]"
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="route-draw"
              pathLength={1}
              d="M0 0A100 100 0 0 0 100 100"
              stroke="var(--color-blue)"
              strokeWidth={3}
              vectorEffect="non-scaling-stroke"
              style={{ ['--d' as string]: '600ms' }}
            />
          </svg>
          <svg
            className="hero-rise pointer-events-none absolute -bottom-[30px] -left-[6px] z-10 h-[142px] w-[142px] overflow-visible md:left-[10px] md:h-[206px] md:w-[206px] lg:-left-[30px] lg:h-[270px] lg:w-[270px]"
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
            focusable="false"
            style={{ ['--d' as string]: '1200ms' }}
          >
            <path
              d="M0 0A100 100 0 0 0 100 100"
              stroke="var(--color-cyan)"
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeDasharray="0.1 8"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
