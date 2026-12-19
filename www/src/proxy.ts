// Flux Shield - Pre-launch proxy: every page shows the coming soon page
// Copyright (c) 2026 Flux Labs

import { NextResponse, type NextRequest } from 'next/server'
import launchMode from '../lib/launch-mode.js'

const COMING_SOON_PATH = '/coming-soon'

export function proxy(request: NextRequest) {
  if (!launchMode.showComingSoon()) {
    // After launch the coming soon page itself goes away.
    if (request.nextUrl.pathname === COMING_SOON_PATH) {
      return NextResponse.redirect(new URL('/', request.url))
    }
    return NextResponse.next()
  }
  if (request.nextUrl.pathname === COMING_SOON_PATH) return NextResponse.next()
  return NextResponse.rewrite(new URL(COMING_SOON_PATH, request.url))
}

export const config = {
  // Everything except Next's own files, the API proxy, robots/sitemap and public files (anything with a dot).
  matcher: ['/((?!_next/|backend/|robots\\.txt|sitemap\\.xml|.*\\..*).*)'],
}
