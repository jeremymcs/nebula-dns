// Flux Shield - Page Titles, Descriptions and Retired Docs Links
// Copyright (c) 2026 Jeremy McSpadden <jeremy@fluxlabs.net>
'use strict'

/**
 * Each public page's own title and description (plain English, 110-160
 * characters), used for the <title>, meta description, Open Graph tags and
 * canonical link. Titles get " · Flux Shield" added unless `absolute` is set.
 */
const PAGES = {
  '/': {
    absolute: 'Flux Shield: DNS security for your business',
    description:
      'Flux Shield stops scam, malware and unsafe websites before they load on any computer in your business. Set up and watched for you by Flux Labs.',
  },
  '/features': {
    title: 'What’s included',
    description:
      'See everything Flux Shield does: blocks threats and unsafe sites, keeps a log of every lookup, sends monthly reports and protects laptops away from the office.',
  },
  '/pricing': {
    title: 'Pricing',
    description:
      'Flux Shield is a managed service from Flux Labs with one predictable monthly price. Setup, monitoring and monthly reports come with every option.',
  },
  '/enterprise': {
    title: 'For larger organizations',
    description:
      'Flux Shield for larger organizations: single sign-on, roles for your team, audit logs, an API, custom terms and hands-on help rolling it out.',
  },
  '/msp': {
    title: 'For MSPs',
    description:
      'Run DNS filtering for every client from one console, with client workspaces, policy templates, reports across clients and your own branding.',
  },
  '/about': {
    title: 'About Flux Labs',
    description:
      'Flux Shield is built and run by Flux Labs, a managed IT and security company in Panama City, Florida, that looks after businesses across the Panhandle.',
  },
  '/contact': {
    title: 'Contact Flux Labs',
    description:
      'Tell us about your business and what worries you. A real person at Flux Labs in Panama City will get back to you about protecting your offices.',
  },
  '/signup': {
    title: 'Get started',
    description:
      'Start protecting your business with Flux Shield. Tell us about your offices and team, and Flux Labs will set it up and get your people covered.',
  },
  '/careers': {
    title: 'Careers',
    description:
      'Join the team that builds Flux Shield. See how we work, what we offer and the roles open now in engineering, security research and customer success.',
  },
  '/security': {
    title: 'How we protect your data',
    description:
      'How Flux Shield keeps your data safe: encryption in transit and at rest, role-based access, audit logs, outside audits and how to report a security problem.',
  },
  '/status': {
    title: 'Service status',
    description:
      'Check whether Flux Shield is working right now. See the current state of DNS filtering, the dashboard and the services behind them.',
  },
  '/blog': {
    title: 'Blog',
    description:
      'Plain-English articles on DNS security, blocking scam and unsafe websites, and keeping your business safe online, from the Flux Labs team.',
  },
  '/docs': {
    title: 'Documentation',
    description:
      'Flux Shield documentation: how to get started, point your network at our filters, use the API and find help from the Flux Labs team when you need it.',
  },
  '/docs/guides': {
    title: 'Setup guides',
    description:
      'Step-by-step Flux Shield guides for setting up DNS filtering, building policies, covering every location and protecting laptops on the road.',
  },
  '/docs/api': {
    title: 'API reference',
    description:
      'The Flux Shield REST API: how to sign requests with a token, the endpoints for policies, locations, lists and reports, and the rate limits.',
  },
  '/privacy': {
    title: 'Privacy policy',
    description:
      'How Flux Labs collects, uses and protects information when you use Flux Shield, how long we keep it, who we share it with and the choices you have.',
  },
  '/terms': {
    title: 'Terms of service',
    description:
      'The terms that apply when your business uses Flux Shield from Flux Labs: your account, acceptable use, payment, service changes and liability.',
  },
  '/gdpr': {
    title: 'GDPR',
    description:
      'How Flux Shield handles personal data under the GDPR: the legal reasons we process it, how we protect it, transfers outside the EU and your rights.',
  },
  '/sla': {
    title: 'Service level agreement',
    description:
      'The Flux Shield service level agreement: the uptime we commit to, how we measure it, how fast we respond to problems and the credits if we fall short.',
  },
}

/**
 * Docs links that never had a page. Each goes to the closest page that
 * exists, so old links and bookmarks still land somewhere useful.
 */
const RETIRED_DOCS_LINKS = [
  { source: '/docs/guides/setup-dns', destination: '/blog/getting-started' },
  { source: '/docs/guides/policies', destination: '/docs/guides' },
  { source: '/docs/guides/block-pages', destination: '/features' },
  { source: '/docs/guides/reports', destination: '/features' },
  { source: '/docs/guides/agents', destination: '/features' },
  { source: '/docs/guides/sso', destination: '/enterprise' },
  { source: '/docs/guides/api-quickstart', destination: '/docs/api' },
  { source: '/docs/security/threat-feeds', destination: '/features' },
  { source: '/docs/security/block-lists', destination: '/blog/content-filtering' },
  { source: '/docs/security/allow-lists', destination: '/blog/content-filtering' },
  { source: '/docs/advanced/doh', destination: '/features' },
  { source: '/docs/advanced/dot', destination: '/features' },
  { source: '/docs/advanced/siem', destination: '/enterprise' },
  { source: '/docs/account/mfa', destination: '/security' },
  { source: '/docs/account/teams', destination: '/enterprise' },
  { source: '/docs/account/billing', destination: '/pricing' },
  { source: '/docs/webhooks', destination: '/docs/api' },
  { source: '/docs/examples', destination: '/docs/api' },
  { source: '/community', destination: '/contact' },
  { source: '/blog/releases', destination: '/blog' },
]

function buildRetiredDocsRedirects() {
  return RETIRED_DOCS_LINKS.map((r) => ({ ...r, permanent: true }))
}

module.exports = { PAGES, RETIRED_DOCS_LINKS, buildRetiredDocsRedirects }
