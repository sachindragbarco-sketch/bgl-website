// Builds the static review preview into ./out.
// The enquiry endpoint needs a server, so it is set aside for this build and
// the form runs as a clearly labelled demonstration.
import { execSync } from 'node:child_process';
import { existsSync, renameSync } from 'node:fs';

const api = 'src/app/api';
const parked = 'src/app/_api-parked'; // underscore folders are not routed
if (existsSync(api)) renameSync(api, parked);
try {
  execSync('next build', {
    stdio: 'inherit',
    env: { ...process.env, STATIC_PREVIEW: '1', NEXT_PUBLIC_SITE_MODE: process.env.NEXT_PUBLIC_SITE_MODE || 'review' },
  });
} finally {
  if (existsSync(parked)) renameSync(parked, api);
}
