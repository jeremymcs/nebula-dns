// Flux Shield - Sitemap (every public page plus blog posts)
// Copyright (c) 2026 Jeremy McSpadden <jeremy@fluxlabs.net>

import fs from 'fs'
import path from 'path'
import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/config'
import { SEO_PATHS } from '@/lib/seo'
import launchMode from '../../lib/launch-mode.js'

export default function sitemap(): MetadataRoute.Sitemap {
  // Nothing to advertise before launch (see lib/launch-mode.js).
  if (!launchMode.allowIndexing()) return []
  const dir = path.join(process.cwd(), 'src/content/blog')
  const posts = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith('.mdx')).map((f) => `/blog/${f.replace(/\.mdx$/, '')}`)
    : []
  return [...SEO_PATHS, ...posts].map((p) => ({ url: `${SITE_URL}${p === '/' ? '' : p}` }))
}
