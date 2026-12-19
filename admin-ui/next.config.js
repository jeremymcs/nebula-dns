// Nebula DNS - Admin UI Next.js Configuration
// Configures rewrites for API proxy and build options
// Copyright (c) 2026 Jeremy McSpadden <jeremy@fluxlabs.net>

const path = require('path')

const brandModule = path.join(__dirname, '../shared/product-brand.ts')

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    externalDir: true,
  },
  // Keep every page out of search engines (robots.txt in src/app/robots.ts says the same).
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }] }]
  },
  webpack: (config) => {
    config.resolve.alias['@nebula/brand'] = brandModule
    return config
  },
};

module.exports = nextConfig;
