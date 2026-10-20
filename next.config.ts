import type { NextConfig } from 'next';

// STATIC_PREVIEW=1 produces a static review build (no server, form runs as a
// demonstration). The normal build is the real site with the enquiry endpoint.
const staticPreview = process.env.STATIC_PREVIEW === '1';

const nextConfig: NextConfig = {
  ...(staticPreview ? { output: 'export' } : {}),
  images: {
    unoptimized: staticPreview,
    formats: ['image/avif', 'image/webp'],
  },
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_STATIC_PREVIEW: staticPreview ? '1' : '0',
  },
};

export default nextConfig;
