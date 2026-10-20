import 'server-only';
import { enquiryTypeLabels, fieldLabels, type EnquiryFields } from './enquiry';

/**
 * Enquiry delivery. Secrets are read from server-side environment variables
 * only (see .env.example). Configure Resend email, a CRM/automation webhook,
 * or both — if both are set, the enquiry is sent to each.
 */

export type DeliveryStatus = {
  configured: boolean;
  channels: ('email' | 'webhook')[];
};

export function getDeliveryStatus(): DeliveryStatus {
  const channels: DeliveryStatus['channels'] = [];
  if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO && process.env.ENQUIRY_FROM) channels.push('email');
  if (process.env.ENQUIRY_WEBHOOK_URL) channels.push('webhook');
  return { configured: channels.length > 0, channels };
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function rows(e: EnquiryFields, serviceTitle: string) {
  const pairs: [string, string][] = [['Enquiry type', enquiryTypeLabels[e.type]]];
  (Object.keys(fieldLabels) as (keyof typeof fieldLabels)[]).forEach((k) => {
    const v = k === 'service' ? (e.type === 'quote' ? serviceTitle : '') : e[k];
    if (v) pairs.push([fieldLabels[k], v]);
  });
  return pairs;
}

async function sendEmail(e: EnquiryFields, serviceTitle: string) {
  const pairs = rows(e, serviceTitle);
  const subject = `${enquiryTypeLabels[e.type]} from ${e.name}${e.company ? `, ${e.company}` : ''}`;
  const html = `<h2 style="font-family:Arial,sans-serif;color:#27368F">${esc(subject)}</h2>
<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${pairs
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#475467;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;color:#101828;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join('')}</table>`;
  const text = pairs.map(([k, v]) => `${k}: ${v}`).join('\n');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM,
      to: process.env.ENQUIRY_TO!.split(',').map((s) => s.trim()),
      reply_to: e.email,
      subject,
      html,
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
}

async function sendWebhook(e: EnquiryFields, serviceTitle: string) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (process.env.ENQUIRY_WEBHOOK_SECRET) headers['X-BGL-Signature'] = process.env.ENQUIRY_WEBHOOK_SECRET;
  const res = await fetch(process.env.ENQUIRY_WEBHOOK_URL!, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      source: 'bgl-website',
      receivedAt: new Date().toISOString(),
      enquiry: { ...e, serviceTitle: e.type === 'quote' ? serviceTitle : undefined },
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

/** Resolves only when every configured channel accepted the enquiry. */
export async function deliverEnquiry(e: EnquiryFields, serviceTitle: string) {
  const { channels } = getDeliveryStatus();
  await Promise.all(
    channels.map((c) => (c === 'email' ? sendEmail(e, serviceTitle) : sendWebhook(e, serviceTitle))),
  );
}

export async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not enabled
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
    signal: AbortSignal.timeout(8_000),
  });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  return data.success === true;
}
