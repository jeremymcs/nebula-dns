// Flux Shield - robots.txt: the signed-in app is never meant for search engines
// Copyright (c) 2026 Flux Labs

import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } }
}
