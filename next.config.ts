import type { NextConfig } from 'next';

import { createMDX } from 'fumadocs-mdx/next';
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_SERVER } from 'next/constants';

const nextConfig: NextConfig = {
  reactCompiler: true,
  typedRoutes: true,
  pageExtensions: ['jsx', 'mdx', 'tsx']
};

const withMDX = createMDX();

// `next start` берёт уже собранный контент: source.config.ts и content/ в рантайме не нужны
const config = (phase: string) => {
  if (phase === PHASE_PRODUCTION_SERVER) return nextConfig;
  if (phase === PHASE_DEVELOPMENT_SERVER && process.env.JUNIORS_AUTH_MOCK === '1') {
    return withMDX({
      ...nextConfig,
      env: { NEXT_PUBLIC_AUTH_API_URL: '' },
      rewrites: async () => [
        { source: '/auth/:path*', destination: 'http://127.0.0.1:7777/auth/:path*' },
        { source: '/profiles/:path*', destination: 'http://127.0.0.1:7777/profiles/:path*' }
      ]
    });
  }
  return withMDX(nextConfig);
};

export default config;
