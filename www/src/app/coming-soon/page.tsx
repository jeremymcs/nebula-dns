// Flux Shield - Coming soon page (shown in production until launch; see lib/launch-mode.js)
// Copyright (c) 2026 Flux Labs

import type { Metadata } from 'next'
import { APP_URL } from '@/lib/config'
import {
  currentCopyrightYear,
  FLUX_LABS_NAME,
  FLUX_LABS_PHONE,
  FLUX_LABS_PHONE_HREF,
  FLUX_LABS_URL,
  PRODUCT_NAME,
} from '@/lib/branding'
import { ProductWordmark } from '@/components/ProductWordmark'
import { ShieldMark } from '@/components/ShieldMark'

export const metadata: Metadata = {
  title: { absolute: `${PRODUCT_NAME} · Coming soon` },
  description: `${PRODUCT_NAME}, DNS security from ${FLUX_LABS_NAME}, is coming soon.`,
  robots: { index: false, follow: false },
}

export default function ComingSoonPage() {
  return (
    <div className="fx-band relative flex min-h-screen flex-col overflow-hidden text-[var(--fx-navy-text)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-[0.12] blur-3xl"
        style={{ background: 'var(--fx-grad)' }}
      />

      <header className="relative mx-auto flex w-full max-w-[1200px] items-center px-6 pt-8">
        <span className="flex items-center gap-2.5">
          <ShieldMark className="h-[32px] w-[32px]" ringColor="#0F1F42" />
          <ProductWordmark className="text-[19px] font-semibold text-white" accentClassName="text-[#7DC8E5]" />
        </span>
      </header>

      <main className="relative mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-6 py-20">
        <div className="max-w-[640px]">
          <div className="text-[13px] font-semibold uppercase tracking-[1.5px] text-[var(--fx-amber)]">Coming soon</div>
          <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.08] tracking-[-1.4px] text-white">
            DNS security for your business, managed by {FLUX_LABS_NAME}.
          </h1>
          <p className="mt-5 max-w-[540px] text-[17px] leading-relaxed">
            {PRODUCT_NAME} stops scam, malware and unsafe websites before they load on any computer in your
            business. We&rsquo;re putting the finishing touches on it now.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={FLUX_LABS_PHONE_HREF}
              className="fx-btn-grad inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold no-underline"
            >
              Talk to Flux Labs · {FLUX_LABS_PHONE}
            </a>
            <a
              href={FLUX_LABS_URL}
              className="fx-btn-outline-light inline-flex h-12 items-center px-6 text-[15px] font-semibold no-underline"
            >
              Visit fluxlabs.net
            </a>
          </div>

          <p className="mt-8 text-sm">
            Already a client?{' '}
            <a href={APP_URL} className="font-semibold text-[#7DC8E5] no-underline hover:text-white">
              Sign in to your dashboard &rarr;
            </a>
          </p>
        </div>
      </main>

      <footer className="relative mx-auto w-full max-w-[1200px] px-6 text-[13px] text-[#A7B2C7]">
        <div className="border-t border-[var(--fx-navy-line)] py-6">
          © {currentCopyrightYear()} {FLUX_LABS_NAME} · Panama City, Florida
        </div>
      </footer>
    </div>
  )
}
