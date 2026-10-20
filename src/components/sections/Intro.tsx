import Link from 'next/link';
import { home, isVisible } from '@/content/site';
import { ArcImage } from '../Decor';
import { BlurWords } from '../Motion';

export function Intro() {
  const c = home.intro;
  if (!isVisible(c)) return null;
  return (
    <section className="relative overflow-hidden py-20 md:py-28 lg:py-36" aria-labelledby="intro-title">
      <div aria-hidden="true" data-parallax="-0.12" className="pointer-events-none absolute -right-32 top-1/4">
        <div className="bloom bloom-drift h-[28rem] w-[28rem] bg-cyan/15" />
      </div>
      <div className="container-x grid gap-12 md:grid-cols-12 md:items-center lg:gap-16">
        <div data-reveal="scale" className="md:col-span-5 md:pr-4">
          <ArcImage parallax image={c.image} corner="tr" radius="lg" sizes="(min-width: 768px) 40vw, 100vw" className="mr-4 aspect-[4/5] md:mr-0" imgClassName="object-[50%_62%]" />
        </div>
        <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
          <h2 id="intro-title" className="text-display text-indigo"><BlurWords text={c.title} /></h2>
          <div data-reveal="rise" style={{ ['--d' as string]: '250ms' }} className="prose-bgl mt-7 max-w-xl text-lead text-slate">
            {c.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link href="/about" className="link-underline mt-8 inline-flex min-h-11 items-center font-medium text-blue hover:text-indigo">
            {c.link}
          </Link>
        </div>
      </div>
    </section>
  );
}
