import { loadEnvConfig } from '@next/env';
import path from 'node:path';
import type { NextConfig } from 'next';

if (process.env.NODE_ENV === 'development') {
  const inheritedKeys = new Set(Object.keys(process.env));
  loadEnvConfig(path.resolve(process.cwd(), '../..'), true, undefined, true);

  for (const key of Object.keys(process.env)) {
    if (key !== 'NEXT_PUBLIC_API_URL' && !inheritedKeys.has(key)) {
      delete process.env[key];
    }
  }
}

const nextConfig: NextConfig = {
  ...(process.env.NEXT_PUBLIC_API_URL
    ? { env: { NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL } }
    : {}),
  transpilePackages: ['@church/ui-components', '@church/liturgical-theming'],
};

export default nextConfig;
