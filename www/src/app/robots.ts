// Flux Shield - robots.txt (blocks all crawlers until launch; see lib/launch-mode.js)
// Copyright (c) 2026 Flux Labs

import type { MetadataRoute } from 'next'
import launchMode from '../../lib/launch-mode.js'
import { SITE_URL } from '@/lib/config'

export default function robots(): MetadataRoute.Robots {
  if (!launchMode.allowIndexing()) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` }
}
