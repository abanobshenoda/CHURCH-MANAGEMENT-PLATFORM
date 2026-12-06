import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@church/ui-components', '@church/liturgical-theming'],
};

export default nextConfig;
