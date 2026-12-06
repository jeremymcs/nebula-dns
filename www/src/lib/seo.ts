// Flux Shield - Page Metadata Helper (title, description, canonical, Open Graph)
// Copyright (c) 2026 Jeremy McSpadden <jeremy@fluxlabs.net>

import type { Metadata } from 'next'
import pageSeo from '../../lib/page-seo.js'
import { PRODUCT_NAME } from '@/lib/branding'

type PageSeo = { title?: string; absolute?: string; description: string }

const PAGES = pageSeo.PAGES as Record<string, PageSeo>

const OG_IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: PRODUCT_NAME }

/** Metadata for one page: its own title, description and a canonical link. */
export function metaFor(path: string, override?: PageSeo): Metadata {
  const page = override ?? PAGES[path]
  if (!page) throw new Error(`No title and description for ${path} in lib/page-seo.js`)
  const fullTitle = page.absolute ?? `${page.title} · ${PRODUCT_NAME}`
  return {
    title: page.absolute ? { absolute: page.absolute } : page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      siteName: PRODUCT_NAME,
      type: path.startsWith('/blog/') ? 'article' : 'website',
      title: fullTitle,
      description: page.description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: page.description,
      images: [OG_IMAGE.url],
    },
  }
}

export const SEO_PATHS = Object.keys(PAGES)
