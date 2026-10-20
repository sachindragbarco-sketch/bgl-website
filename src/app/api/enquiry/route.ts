import { NextResponse } from 'next/server';
import { deliverEnquiry, getDeliveryStatus, verifyTurnstile } from '@/lib/delivery';
import { NOT_SURE, normaliseEnquiry, validateEnquiry } from '@/lib/enquiry';
import { visibleServices } from '@/content/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BYTES = 20_000;
const MIN_FILL_MS = 3_000; // faster than any person can fill the form
const MAX_FILL_MS = 24 * 60 * 60 * 1000;

// Best-effort per-instance rate limit: 5 submissions per IP per 10 minutes.
// For multi-instance hosting, put a shared limiter (e.g. Upstash, WAF rule) in front.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const reply = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';

  if (!req.headers.get('content-type')?.includes('application/json')) {
    return reply(415, { ok: false, code: 'bad_request' });
  }
  const raw = await req.text();
  if (raw.length > MAX_BYTES) return reply(413, { ok: false, code: 'too_large' });

  if (limited(ip)) return reply(429, { ok: false, code: 'rate_limited' });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false, code: 'bad_request' });
  }

  // Spam checks. Bots get a generic response so they learn nothing.
  const honeypot = typeof body.website === 'string' ? body.website : '';
  const startedAt = Number(body.startedAt);
  const elapsed = Date.now() - startedAt;
  if (honeypot || !Number.isFinite(startedAt) || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return reply(400, { ok: false, code: 'rejected' });
  }
  if (!(await verifyTurnstile(typeof body.turnstileToken === 'string' ? body.turnstileToken : undefined, ip))) {
    return reply(400, { ok: false, code: 'verification_failed' });
  }

  const enquiry = normaliseEnquiry(body);
  const services = visibleServices();
  const errors = validateEnquiry(
    enquiry,
    services.map((s) => s.slug),
  );
  if (Object.keys(errors).length) return reply(422, { ok: false, code: 'invalid', errors });

  if (!getDeliveryStatus().configured) {
    return reply(503, { ok: false, code: 'not_configured' });
  }

  const serviceTitle =
    enquiry.service === NOT_SURE ? 'Not sure yet' : services.find((s) => s.slug === enquiry.service)?.title ?? '';

  try {
    await deliverEnquiry(enquiry, serviceTitle);
  } catch (err) {
    console.error('[enquiry] delivery failed:', err instanceof Error ? err.message : err);
    return reply(502, { ok: false, code: 'delivery_failed' });
  }
  return reply(200, { ok: true });
}

/** Lets the form know at runtime whether enquiries will be delivered. Exposes no secrets. */
export function GET() {
  return reply(200, { configured: getDeliveryStatus().configured });
}
