// Run before going live: `npm run launch-check`.
// Fails with a list of what still blocks a launch-ready (not review) site.
import { readFileSync, existsSync } from 'node:fs';

const env = { ...process.env };
if (existsSync('.env.local')) {
  for (const line of readFileSync('.env.local', 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in env)) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
const src = readFileSync('src/content/site.ts', 'utf8');
const problems = [];

if (env.NEXT_PUBLIC_SITE_MODE === 'review') problems.push('NEXT_PUBLIC_SITE_MODE is "review" (the review bar and draft content would show).');
const email = env.RESEND_API_KEY && env.ENQUIRY_TO && env.ENQUIRY_FROM;
if (!email && !env.ENQUIRY_WEBHOOK_URL) problems.push('No enquiry delivery configured (set Resend email or ENQUIRY_WEBHOOK_URL).');
if (!/approved:\s*true/.test(src)) problems.push('Privacy notice not approved (privacy.approved is false).');

const block = (name) => {
  const start = src.indexOf(`export const ${name}`);
  return start === -1 ? '' : src.slice(start, src.indexOf('\n];', start));
};
const confirmedIn = (name) => (block(name).match(/status: 'confirmed'/g) || []).length;
if (!confirmedIn('services')) problems.push('No services are confirmed — the Services section and pages would be empty.');
for (const name of ['approach', 'about', 'network']) {
  const s = src.slice(src.indexOf(`export const ${name}`), src.indexOf(`export const ${name}`) + 200);
  if (/status: 'draft'/.test(s)) problems.push(`"${name}" content is still draft and will be hidden.`);
}
const intro = src.slice(src.indexOf('intro: {'), src.indexOf('intro: {') + 120);
if (/status: 'draft'/.test(intro)) problems.push('Home introduction is still draft and will be hidden.');
const contact = src.slice(src.indexOf('export const contact'), src.indexOf('};', src.indexOf('export const contact')));
if (!/(phones|emails): \[\s*['{]/.test(contact)) problems.push('No verified phone or email in contact details.');

if (problems.length) {
  console.error('\nNot launch-ready:\n' + problems.map((p) => `  • ${p}`).join('\n') + '\n');
  process.exit(1);
}
console.log('Launch check passed.');
