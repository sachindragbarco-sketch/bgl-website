import { contact, telHref } from '@/content/site';

/**
 * Address, phone numbers, emails and hours, as one definition list.
 * `dark` styles it for the footer; the default suits light sections.
 */
export function ContactDetails({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const label = dark ? 'text-white/55' : 'text-slate';
  const value = dark ? 'text-white/85' : 'text-ink';
  const link = dark ? 'link-underline hover:text-white' : 'link-underline text-blue hover:text-indigo';
  const groups: { title: string; body: React.ReactNode }[] = [];

  if (contact.address.length) {
    groups.push({
      title: 'Address',
      body: (
        <address className="not-italic">
          {contact.address.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </address>
      ),
    });
  }
  if (contact.phones.length) {
    groups.push({
      title: 'Phone',
      body: (
        <ul className="grid gap-1">
          {contact.phones.map((p) => (
            <li key={p.number}>
              <a href={telHref(p.number)} className={link}>{p.number}</a>
              {p.name && <span className={label}> ({p.name})</span>}
            </li>
          ))}
        </ul>
      ),
    });
  }
  if (contact.emails.length || contact.whatsapp) {
    groups.push({
      title: 'Email',
      body: (
        <ul className="grid gap-1">
          {contact.emails.map((e) => (
            <li key={e}>
              <a href={`mailto:${e}`} className={link}>{e}</a>
            </li>
          ))}
          {contact.whatsapp && (
            <li>
              <a href={`https://wa.me/${contact.whatsapp}`} className={link} target="_blank" rel="noopener">
                Message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          )}
        </ul>
      ),
    });
  }
  if (contact.hours) groups.push({ title: 'Business hours', body: contact.hours });

  return (
    <dl className={className}>
      {groups.map((g) => (
        <div key={g.title}>
          <dt className={`text-[0.78rem] font-semibold uppercase tracking-[0.08em] ${label}`}>{g.title}</dt>
          <dd className={`mt-1.5 ${value}`}>{g.body}</dd>
        </div>
      ))}
    </dl>
  );
}
