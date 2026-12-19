// Nebula DNS - Marketing Website Next.js Configuration
// Configures MDX support and standalone build output
// Copyright (c) 2026 Jeremy McSpadden <jeremy@fluxlabs.net>

const path = require('path')

const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
  options: {},
})

const workspaceRoot = path.join(__dirname, '..')
const {
  buildWwwLegacyAppRedirects,
  buildLegacyMarketingHostRedirects,
  resolveAppOrigin,
} = require('./lib/legacy-app-redirects.js')
const { buildRetiredDocsRedirects } = require('./lib/page-seo.js')
const { allowIndexing, NOINDEX_VALUE } = require('./lib/launch-mode.js')

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  experimental: {
    externalDir: true,
  },
  turbopack: {
    root: workspaceRoot,
  },
  // Pre-launch: tell search engines not to index anything (see lib/launch-mode.js).
  async headers() {
    if (allowIndexing()) return []
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: NOINDEX_VALUE }] }]
  },
  async redirects() {
    const appOrigin = resolveAppOrigin()
    return [
      ...buildLegacyMarketingHostRedirects(),
      ...buildRetiredDocsRedirects(),
      ...buildWwwLegacyAppRedirects(appOrigin),
      // No live status page or SLA yet: send visitors to a person until those exist.
      { source: '/status', destination: '/contact', permanent: false },
      { source: '/sla', destination: '/contact', permanent: false },
    ]
  },
};

module.exports = withMDX(nextConfig);
