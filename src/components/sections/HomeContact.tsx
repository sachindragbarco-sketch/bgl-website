import { hasContact } from '@/content/site';
import { ContactDetails } from '../ContactDetails';
import { BlurWords } from '../Motion';

/** Address and contact details, closing the home page. */
export function HomeContact() {
  if (!hasContact()) return null;
  return (
    <section className="relative overflow-hidden border-t border-line bg-white py-16 md:py-20" aria-labelledby="home-contact-title">
      <div aria-hidden="true" data-parallax="-0.1" className="pointer-events-none absolute -right-24 top-0">
        <div className="bloom bloom-drift h-80 w-80 bg-blue/10" />
      </div>
      <div className="container-x relative">
        <h2 id="home-contact-title" className="text-title text-indigo"><BlurWords text="Contact us" /></h2>
        <div data-reveal="rise" data-spot className="spot-card mt-8 rounded-2xl border border-line bg-white/80 p-6 md:p-8">
          <ContactDetails className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4" />
        </div>
      </div>
    </section>
  );
}
