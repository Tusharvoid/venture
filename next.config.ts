import type { NextConfig } from 'next';

// Static export for Cloudflare Workers static assets (output in ./out).
// Redirects and headers live in public/_redirects and public/_headers.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;