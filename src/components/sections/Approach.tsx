import { approach, isVisible } from '@/content/site';
import { RouteDots } from '../Decor';
import { BlurWords } from '../Motion';

/** A real sequence, so it is numbered and joined by a route line. */
export function Approach() {
  if (!isVisible(approach)) return null;
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mist via-haze/60 to-mist py-20 md:py-28" aria-labelledby="approach-title">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden="true" data-parallax="0.1" className="pointer-events-none absolute -left-20 bottom-0">
        <div className="bloom bloom-drift h-80 w-[34rem] bg-blue/10" />
      </div>
      <div className="container-x relative">
        <div className="max-w-2xl">
          <h2 id="approach-title" className="text-display text-indigo"><BlurWords text={approach.title} /></h2>
          <p data-reveal="rise" style={{ ['--d' as string]: '200ms' }} className="mt-4 text-lead text-slate">{approach.intro}</p>
        </div>
        <ol data-reveal="fade" className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <RouteDots className="route-reveal vertical absolute left-[1.45rem] top-12 bottom-12 w-1 md:hidden" vertical />
          <RouteDots className="route-reveal absolute left-14 right-[calc(33.333%-1rem)] top-[1.45rem] hidden h-1 md:block" />
          {approach.steps.map((step, i) => (
            <li key={step.title} data-reveal="rise" style={{ ['--d' as string]: `${300 + i * 260}ms` }} className="group relative grid grid-cols-[3rem_1fr] gap-5 md:block">
              <span
                className={`relative z-10 grid h-12 w-12 place-items-center rounded-full font-display text-lg font-semibold transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110 ${
                  i === approach.steps.length - 1 ? 'bg-gradient-to-br from-indigo to-blue text-white shadow-[0_10px_24px_-10px_rgb(12_117_187/0.8)]' : 'border-2 border-indigo bg-mist text-indigo group-hover:bg-indigo group-hover:text-white'
                }`}
                aria-hidden="true"
              >
                {i === approach.steps.length - 1 && <span className="pulse-ring absolute inset-0 rounded-full border-2 border-cyan" />}
                {i + 1}
              </span>
              <div className="md:mt-7 md:pr-6">
                <h3 className="font-display text-[1.28rem] leading-snug text-ink">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 text-slate">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
