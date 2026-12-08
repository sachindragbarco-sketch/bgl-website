'use client';

import Script from 'next/script';
import { useSearchParams } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import {
  ENQUIRY_TYPES,
  NOT_SURE,
  emptyEnquiry,
  enquiryTypeLabels,
  fieldLabels,
  fieldsFor,
  requiredFields,
  validateEnquiry,
  type EnquiryFields,
  type EnquiryType,
  type FieldErrors,
  type FieldName,
} from '@/lib/enquiry';

type Option = { slug: string; title: string };
type Status = 'idle' | 'sending' | 'sent' | 'demo' | 'error';

const submitLabel: Record<EnquiryType, string> = {
  quote: 'Send quote request',
  general: 'Send enquiry',
  partnership: 'Send partnership enquiry',
};

const typeHints: Record<EnquiryType, string> = {
  quote: 'Prices and options for a shipment',
  general: 'Questions about services or an existing shipment',
  partnership: 'For overseas forwarders and agents',
};

const messageLabel: Record<EnquiryType, string> = {
  quote: 'Anything else we should know',
  general: 'How can we help?',
  partnership: 'Tell us about your company',
};

const hints: Partial<Record<FieldName, string>> = {
  origin: 'City and country, or the port or airport',
  destination: 'City and country, or the port or airport',
  cargo: 'What it is, how it is packed, and any special handling',
  volume: 'For example 2 × 40ft containers, 12 pallets or 850 kg',
  lanes: 'Countries, ports or regions, and the services you offer',
};

const autoComplete: Partial<Record<FieldName, string>> = {
  name: 'name',
  company: 'organization',
  email: 'email',
  phone: 'tel',
  country: 'country-name',
};

export function EnquiryForm({
  services,
  deliveryConfigured,
  showPrivacyLink = true,
  turnstileSiteKey,
}: {
  services: Option[];
  deliveryConfigured: boolean;
  /** False while the privacy notice is hidden on the live site. */
  showPrivacyLink?: boolean;
  turnstileSiteKey?: string;
}) {
  const staticPreview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1';
  const [configured, setConfigured] = useState(deliveryConfigured);
  const demo = staticPreview || !configured;

  // Delivery can be configured after the page was built; ask the server.
  useEffect(() => {
    if (staticPreview) return;
    fetch('/api/enquiry', { cache: 'no-store' })
      .then((r) => r.json())
      .then((j: { configured?: boolean }) => setConfigured(j.configured === true))
      .catch(() => {});
  }, [staticPreview]);
  const params = useSearchParams();
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;

  const [data, setData] = useState<EnquiryFields>(() => emptyEnquiry());
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [notice, setNotice] = useState('');
  const [summary, setSummary] = useState<FieldName[]>([]);
  const startedAt = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  const allowed = services.map((s) => s.slug);

  // Preselect from the URL: /contact?type=quote&service=ocean-freight
  useEffect(() => {
    const t = params.get('type') as EnquiryType | null;
    const s = params.get('service');
    setData((d) => ({
      ...d,
      type: t && ENQUIRY_TYPES.includes(t) ? t : d.type,
      service: s && allowed.includes(s) ? s : d.service,
    }));
    setErrors({});
    setSummary([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  useEffect(() => {
    if (summary.length) summaryRef.current?.focus();
  }, [summary]);

  useEffect(() => {
    if (status === 'sent' || status === 'demo') resultRef.current?.focus();
  }, [status]);

  const visible = fieldsFor[data.type];
  const isRequired = (f: FieldName) => requiredFields[data.type].includes(f);

  function update<K extends FieldName>(field: K, value: EnquiryFields[K]) {
    const next = { ...data, [field]: value };
    setData(next);
    if (touched[field] || errors[field]) {
      const e = validateEnquiry(next, allowed);
      setErrors((prev) => ({ ...prev, [field]: e[field] }));
    }
  }

  function blur(field: FieldName) {
    setTouched((t) => ({ ...t, [field]: true }));
    const e = validateEnquiry(data, allowed);
    setErrors((prev) => ({ ...prev, [field]: e[field] }));
  }

  function setType(type: EnquiryType) {
    setData((d) => ({ ...d, type }));
    setErrors({});
    setSummary([]);
    setNotice('');
    if (status === 'error') setStatus('idle');
  }

  // Only the fields of the current type are validated and sent.
  function payload(): EnquiryFields {
    const out = emptyEnquiry(data.type);
    for (const f of visible) (out as Record<string, unknown>)[f] = data[f];
    out.consent = data.consent;
    return out;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    const body = payload();
    const found = validateEnquiry(body, allowed);
    const order: FieldName[] = [...visible, 'consent'];
    const failed = order.filter((f) => found[f]);
    setErrors(found);
    if (failed.length) {
      setSummary(failed);
      return;
    }
    setSummary([]);
    setNotice('');

    if (staticPreview) {
      setStatus('demo');
      return;
    }

    setStatus('sending');
    const token = formRef.current?.querySelector<HTMLInputElement>('input[name="cf-turnstile-response"]')?.value;
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...body, startedAt: startedAt.current, website: honeypot.current?.value ?? '', turnstileToken: token }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; errors?: FieldErrors };
      if (res.ok && json.ok) {
        setStatus('sent');
        return;
      }
      if (json.code === 'invalid' && json.errors) {
        setErrors(json.errors);
        setSummary(order.filter((f) => json.errors![f]));
        setStatus('idle');
        return;
      }
      if (json.code === 'not_configured') {
        setStatus('demo');
        return;
      }
      setStatus('error');
      setNotice(
        json.code === 'rate_limited'
          ? 'Too many enquiries have been sent from this connection. Wait ten minutes, then try again.'
          : json.code === 'rejected' || json.code === 'verification_failed'
            ? 'This enquiry could not be verified. Refresh the page and try again.'
            : 'Your enquiry was not sent because of a problem on our side. Your details are still here; try again in a moment.',
      );
    } catch {
      setStatus('error');
      setNotice('Your enquiry was not sent. Check your internet connection, then try again. Your details are still here.');
    }
  }

  function reset() {
    setData(emptyEnquiry(data.type));
    setErrors({});
    setTouched({});
    setSummary([]);
    setNotice('');
    setStatus('idle');
    startedAt.current = Date.now();
  }

  /* ---------------------------------------------------------------- */

  if (status === 'sent' || status === 'demo') {
    const sent = status === 'sent';
    return (
      <div className={`border-l-[3px] p-7 md:p-9 ${sent ? 'border-success bg-[#ecfdf3]' : 'border-blue bg-mist'}`} role="status">
        <h2 ref={resultRef} tabIndex={-1} className="font-display text-title text-ink outline-none">
          {sent ? 'Enquiry sent' : 'Demonstration only: nothing was sent'}
        </h2>
        {sent ? (
          <p className="mt-3 text-[1.03rem] text-slate">
            Thank you, {data.name.split(' ')[0]}. Your {enquiryTypeLabels[data.type].toLowerCase()} has reached the BGL team, and they will reply to{' '}
            <strong className="font-medium text-ink">{data.email}</strong>.
          </p>
        ) : (
          <p className="mt-3 text-[1.03rem] text-slate">
            The form is complete and every check passed{staticPreview ? '' : ', including the server’s'}. This review version is not yet connected to BGL’s inbox,
            so the enquiry was not delivered. Once delivery is configured, this step sends it to the team.
          </p>
        )}
        <button type="button" onClick={reset} className="mt-7 inline-flex min-h-12 items-center rounded-md border border-indigo/30 px-5 font-medium text-indigo hover:border-indigo hover:bg-white">
          Send another enquiry
        </button>
      </div>
    );
  }

  const fieldError = (f: FieldName) => (errors[f] ? id(`${f}-error`) : undefined);
  const describedBy = (f: FieldName) => [hints[f] ? id(`${f}-hint`) : '', fieldError(f) ?? ''].filter(Boolean).join(' ') || undefined;
  const label = (f: Exclude<FieldName, 'type' | 'consent'>) => (f === 'message' ? messageLabel[data.type] : fieldLabels[f]);

  const inputClass = (f: FieldName) =>
    `mt-2 block w-full rounded-md border bg-white px-3.5 py-3 text-[1rem] text-ink placeholder:text-slate/60 transition-colors focus:outline-none focus:ring-3 focus:ring-blue/25 ${
      errors[f] ? 'border-danger focus:border-danger' : 'border-[#c4cdda] hover:border-slate focus:border-blue'
    }`;

  const Label = ({ f }: { f: Exclude<FieldName, 'type' | 'consent'> }) => (
    <label htmlFor={id(f)} className="block text-[0.95rem] font-medium text-ink">
      {label(f)}
      {!isRequired(f) && <span className="font-normal text-slate"> (optional)</span>}
    </label>
  );

  const Extra = ({ f }: { f: FieldName }) => (
    <>
      {hints[f] && (
        <p id={id(`${f}-hint`)} className="mt-1.5 text-sm text-slate">
          {hints[f]}
        </p>
      )}
      {errors[f] && (
        <p id={id(`${f}-error`)} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-danger">
          <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
            <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-.75 3.5h1.5v5h-1.5v-5Zm0 6h1.5V12h-1.5v-1.5Z" />
          </svg>
          {errors[f]}
        </p>
      )}
    </>
  );

  const text = (f: Exclude<FieldName, 'type' | 'consent' | 'service' | 'message' | 'cargo' | 'lanes'>, type = 'text', wide = false) =>
    visible.includes(f) && (
      <div className={wide ? 'sm:col-span-2' : ''} key={f}>
        <Label f={f} />
        <input
          id={id(f)}
          name={f}
          type={type}
          value={data[f]}
          onChange={(e) => update(f, e.target.value)}
          onBlur={() => blur(f)}
          required={isRequired(f)}
          aria-invalid={errors[f] ? true : undefined}
          aria-describedby={describedBy(f)}
          autoComplete={autoComplete[f] ?? 'off'}
          inputMode={f === 'phone' ? 'tel' : f === 'email' ? 'email' : undefined}
          className={inputClass(f)}
        />
        <Extra f={f} />
      </div>
    );

  const area = (f: 'message' | 'cargo' | 'lanes', rows = 4) =>
    visible.includes(f) && (
      <div className="sm:col-span-2" key={f}>
        <Label f={f} />
        <textarea
          id={id(f)}
          name={f}
          rows={rows}
          value={data[f]}
          onChange={(e) => update(f, e.target.value)}
          onBlur={() => blur(f)}
          required={isRequired(f)}
          aria-invalid={errors[f] ? true : undefined}
          aria-describedby={describedBy(f)}
          className={`${inputClass(f)} resize-y`}
        />
        <Extra f={f} />
      </div>
    );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={status === 'sending'} className="relative">
      {demo && (
        <div className="mb-8 flex gap-3 border-l-[3px] border-blue bg-mist px-5 py-4 text-[0.95rem] text-ink">
          <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" fill="currentColor">
            <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm-.8 4h1.6v1.6H9.2V5.5Zm0 3h1.6v6H9.2v-6Z" />
          </svg>
          <p>
            <strong className="font-semibold">Demonstration form.</strong> You can test every step, but enquiries from this review version are not delivered to BGL yet.
          </p>
        </div>
      )}

      {summary.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mb-8 border-l-[3px] border-danger bg-[#fef3f2] px-5 py-4 outline-none">
          <h2 className="font-display text-[1.1rem] text-ink">
            {summary.length === 1 ? 'One field needs attention' : `${summary.length} fields need attention`}
          </h2>
          <ul className="mt-2 grid gap-1 text-[0.95rem]">
            {summary.map((f) => (
              <li key={f}>
                <a href={`#${id(f === 'consent' ? 'consent' : f)}`} className="link-underline font-medium text-danger">
                  {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <fieldset>
        <legend className="text-[0.95rem] font-medium text-ink">What would you like to do?</legend>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {ENQUIRY_TYPES.map((t) => (
            <label
              key={t}
              className={`relative flex min-h-[4.75rem] cursor-pointer flex-col justify-center rounded-md border px-4 py-3 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue ${
                data.type === t ? 'border-indigo bg-indigo text-white' : 'border-[#c4cdda] bg-white text-ink hover:border-indigo'
              }`}
            >
              <input type="radio" name="type" value={t} checked={data.type === t} onChange={() => setType(t)} className="sr-only" />
              <span className="font-medium">{enquiryTypeLabels[t]}</span>
              <span className={`mt-0.5 text-[0.82rem] leading-snug ${data.type === t ? 'text-white/80' : 'text-slate'}`}>{typeHints[t]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-9 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        {text('name')}
        {text('company')}
        {text('email', 'email')}
        {text('phone', 'tel')}
        {text('country')}

        {visible.includes('service') && (
          <div className="sm:col-span-2">
            <Label f="service" />
            <select
              id={id('service')}
              name="service"
              value={data.service}
              onChange={(e) => update('service', e.target.value)}
              onBlur={() => blur('service')}
              required
              aria-invalid={errors.service ? true : undefined}
              aria-describedby={describedBy('service')}
              className={`${inputClass('service')} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 6l4 4 4-4' fill='none' stroke='%2327368F' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")] bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat pr-10`}
            >
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
              <option value={NOT_SURE}>Not sure yet</option>
            </select>
            <Extra f="service" />
          </div>
        )}

        {text('origin')}
        {text('destination')}
        {area('cargo', 3)}
        {text('volume')}
        {text('readyDate', 'date')}
        {area('lanes', 3)}
        {area('message', 5)}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id('website')}>Website</label>
        <input ref={honeypot} id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="mt-8">
        <div className="flex items-start gap-3">
          <input
            id={id('consent')}
            type="checkbox"
            checked={data.consent}
            onChange={(e) => update('consent', e.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? id('consent-error') : undefined}
            className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-indigo"
          />
          <label htmlFor={id('consent')} className="cursor-pointer text-[0.95rem] text-ink">
            BGL may use these details to respond to my enquiry
            {showPrivacyLink ? (
              <>
                , as described in the{' '}
                <a href="/privacy" className="link-underline font-medium text-blue" target="_blank" rel="noopener">
                  privacy notice<span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </>
            ) : (
              '.'
            )}
          </label>
        </div>
        <Extra f="consent" />
      </div>

      {turnstileSiteKey && !staticPreview && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile mt-6" data-sitekey={turnstileSiteKey} />
        </>
      )}

      {status === 'error' && notice && (
        <div role="alert" className="mt-8 border-l-[3px] border-danger bg-[#fef3f2] px-5 py-4 text-[0.95rem] text-ink">
          {notice}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-indigo px-7 font-medium text-white transition-colors hover:bg-indigo-deep disabled:cursor-wait disabled:opacity-80 sm:w-auto"
      >
        {status === 'sending' && (
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 16 16" aria-hidden="true" fill="none">
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
            <path d="M14.5 8A6.5 6.5 0 0 0 8 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
        {status === 'sending' ? 'Sending enquiry…' : submitLabel[data.type]}
      </button>
      <p className="sr-only" aria-live="polite">
        {status === 'sending' ? 'Sending your enquiry' : ''}
      </p>
    </form>
  );
}
