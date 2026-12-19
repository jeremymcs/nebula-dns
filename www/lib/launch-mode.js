// Flux Shield - Pre-launch switch (coming soon page + search engine hiding)
// Copyright (c) 2026 Flux Labs
'use strict'

/**
 * Until SITE_LAUNCHED=true is set on the Vercel project, the marketing site is
 * hidden from search engines everywhere, and production shows only the coming
 * soon page. Preview deployments and local dev still show the full site (also
 * hidden from search engines) so it can be reviewed before launch.
 *
 * To launch: set SITE_LAUNCHED=true on nebula-dns-www (Production) and redeploy.
 */

const NOINDEX_VALUE = 'noindex, nofollow, noarchive'

/** @param {NodeJS.ProcessEnv} [env] */
function isLaunched(env = process.env) {
  return String(env.SITE_LAUNCHED || '').trim().toLowerCase() === 'true'
}

/** Show the coming soon page instead of the site (production only, until launch). */
/** @param {NodeJS.ProcessEnv} [env] */
function showComingSoon(env = process.env) {
  if (isLaunched(env)) return false
  const override = String(env.COMING_SOON || '').trim().toLowerCase()
  if (override === 'true') return true
  if (override === 'false') return false
  return env.VERCEL_ENV === 'production'
}

/** Let search engines index the site (only once launched). */
/** @param {NodeJS.ProcessEnv} [env] */
function allowIndexing(env = process.env) {
  return isLaunched(env)
}

module.exports = { NOINDEX_VALUE, isLaunched, showComingSoon, allowIndexing }
