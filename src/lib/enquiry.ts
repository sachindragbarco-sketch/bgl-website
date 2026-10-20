/**
 * Enquiry schema and validation — shared by the form (instant feedback) and
 * the server route (the check that counts). Keep both in step by editing
 * this file only.
 */

export const ENQUIRY_TYPES = ['quote', 'general', 'partnership'] as const;
export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export const enquiryTypeLabels: Record<EnquiryType, string> = {
  quote: 'Request a quote',
  general: 'General enquiry',
  partnership: 'Partnership enquiry',
};

export const NOT_SURE = 'not-sure';

export type EnquiryFields = {
  type: EnquiryType;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  // quote
  service: string;
  origin: string;
  destination: string;
  cargo: string;
  volume: string;
  readyDate: string;
  // partnership
  lanes: string;
  // all
  message: string;
  consent: boolean;
};

export type FieldName = keyof EnquiryFields;
export type FieldErrors = Partial<Record<FieldName, string>>;

export const emptyEnquiry = (type: EnquiryType = 'quote', service = ''): EnquiryFields => ({
  type,
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  service,
  origin: '',
  destination: '',
  cargo: '',
  volume: '',
  readyDate: '',
  lanes: '',
  message: '',
  consent: false,
});

const LIMITS: Partial<Record<FieldName, number>> = {
  name: 120,
  company: 160,
  email: 200,
  phone: 40,
  country: 80,
  service: 60,
  origin: 160,
  destination: 160,
  cargo: 600,
  volume: 160,
  readyDate: 10,
  lanes: 600,
  message: 3000,
};

/** Which fields each enquiry type requires (consent always required). */
export const requiredFields: Record<EnquiryType, FieldName[]> = {
  quote: ['name', 'email', 'service', 'origin', 'destination', 'cargo'],
  general: ['name', 'email', 'message'],
  partnership: ['name', 'company', 'email', 'country', 'message'],
};

/** Fields shown for each type, in form order. */
export const fieldsFor: Record<EnquiryType, FieldName[]> = {
  quote: ['name', 'company', 'email', 'phone', 'service', 'origin', 'destination', 'cargo', 'volume', 'readyDate', 'message'],
  general: ['name', 'company', 'email', 'phone', 'message'],
  partnership: ['name', 'company', 'email', 'phone', 'country', 'lanes', 'message'],
};

// Practical email check: one @, a dot in the domain, no spaces.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-.\s\d]{6,40}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const messages: Partial<Record<FieldName, string>> = {
  name: 'Enter your name.',
  company: 'Enter your company name.',
  email: 'Enter your email address.',
  country: 'Enter the country you are based in.',
  service: 'Choose a service, or “Not sure yet”.',
  origin: 'Enter where the cargo is now.',
  destination: 'Enter where the cargo needs to go.',
  cargo: 'Describe the cargo.',
  message: 'Enter a message.',
};

export function validateEnquiry(data: EnquiryFields, allowedServices: string[]): FieldErrors {
  const errors: FieldErrors = {};
  const type = data.type;
  if (!ENQUIRY_TYPES.includes(type)) return { type: 'Choose an enquiry type.' };

  for (const f of requiredFields[type]) {
    const v = data[f];
    if (typeof v !== 'string' || !v.trim()) errors[f] = messages[f] ?? 'This field is required.';
  }

  for (const [f, max] of Object.entries(LIMITS) as [FieldName, number][]) {
    const v = data[f];
    if (typeof v === 'string' && v.length > max) errors[f] = `Keep this under ${max} characters.`;
  }

  if (data.email.trim() && !EMAIL.test(data.email.trim())) {
    errors.email = 'Enter an email address in the format name@company.com.';
  }
  if (data.phone.trim() && !PHONE.test(data.phone.trim())) {
    errors.phone = 'Enter a phone number using digits, spaces and + only.';
  }
  if (type === 'quote' && data.service && ![...allowedServices, NOT_SURE].includes(data.service)) {
    errors.service = 'Choose a service from the list.';
  }
  if (type === 'quote' && data.readyDate && !DATE.test(data.readyDate)) {
    errors.readyDate = 'Enter a valid date.';
  }
  if (!data.consent) {
    errors.consent = 'Confirm that BGL may use these details to respond.';
  }
  return errors;
}

/** Coerce untrusted JSON into EnquiryFields (unknown keys dropped). */
export function normaliseEnquiry(input: Record<string, unknown>): EnquiryFields {
  const base = emptyEnquiry();
  const out = { ...base } as Record<string, unknown>;
  for (const key of Object.keys(base) as FieldName[]) {
    const v = input[key];
    if (key === 'consent') out[key] = v === true;
    else if (typeof v === 'string') out[key] = v.trim();
  }
  if (!ENQUIRY_TYPES.includes(out.type as EnquiryType)) out.type = 'invalid';
  return out as EnquiryFields;
}

export const fieldLabels: Record<Exclude<FieldName, 'type' | 'consent'>, string> = {
  name: 'Your name',
  company: 'Company',
  email: 'Email address',
  phone: 'Phone number',
  country: 'Country',
  service: 'Service',
  origin: 'From (origin)',
  destination: 'To (destination)',
  cargo: 'Cargo description',
  volume: 'Approximate weight or volume',
  readyDate: 'Cargo ready date',
  lanes: 'Trade lanes and services you cover',
  message: 'Message',
};
