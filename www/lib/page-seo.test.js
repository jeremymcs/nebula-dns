// Flux Shield - Page Titles, Descriptions and Retired Docs Links Tests
// Copyright (c) 2026 Jeremy McSpadden <jeremy@fluxlabs.net>
'use strict'

const { describe, it } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { PAGES, RETIRED_DOCS_LINKS, buildRetiredDocsRedirects } = require('./page-seo.js')

const APP = path.join(__dirname, '..', 'src', 'app')
const BLOG = path.join(__dirname, '..', 'src', 'content', 'blog')
const pageExists = (p) =>
  fs.existsSync(path.join(APP, p === '/' ? '' : p, 'page.tsx')) ||
  (p.startsWith('/blog/') && fs.existsSync(path.join(BLOG, `${p.slice(6)}.mdx`)))

function blogDescriptions() {
  return fs.readdirSync(BLOG).filter((f) => f.endsWith('.mdx')).map((f) => {
    const m = fs.readFileSync(path.join(BLOG, f), 'utf8').match(/^description:\s*"(.*)"$/m)
    return [f, m && m[1]]
  })
}

describe('page titles and descriptions', () => {
  it('every page folder has its own entry', () => {
    const walk = (dir, base = '') =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
        if (!d.isDirectory()) return d.name === 'page.tsx' ? [base || '/'] : []
        // coming-soon is the pre-launch page (lib/launch-mode.js), never in the sitemap.
        if (d.name.startsWith('[') || d.name === 'backend' || d.name === 'coming-soon') return []
        return walk(path.join(dir, d.name), `${base}/${d.name}`)
      })
    for (const p of walk(APP)) assert.ok(PAGES[p], `${p} needs a title and description`)
  })

  it('descriptions are 110-160 characters and unique', () => {
    const all = [...Object.values(PAGES).map((p) => p.description), ...blogDescriptions().map(([, d]) => d)]
    for (const d of all) {
      assert.ok(d, 'missing description')
      assert.ok(d.length >= 110 && d.length <= 160, `${d.length} chars: ${d}`)
    }
    assert.equal(new Set(all).size, all.length)
  })

  it('titles are unique and fit in 60 characters with the product name', () => {
    const titles = Object.values(PAGES).map((p) => p.absolute || `${p.title} · Flux Shield`)
    for (const t of titles) assert.ok(t.length <= 60, t)
    assert.equal(new Set(titles).size, titles.length)
  })
})

describe('retired docs links', () => {
  it('each goes to a page that exists, permanently', () => {
    for (const r of buildRetiredDocsRedirects()) {
      assert.equal(r.permanent, true)
      assert.ok(pageExists(r.destination), `${r.source} -> ${r.destination} is missing`)
      assert.ok(!pageExists(r.source), `${r.source} is a real page now`)
    }
    assert.equal(RETIRED_DOCS_LINKS.length, 20)
  })

  it('no page links to a retired path or the API docs host', () => {
    const files = []
    const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((d) => {
      const f = path.join(dir, d.name)
      if (d.isDirectory()) walk(f)
      else if (/\.(tsx?|mdx)$/.test(d.name)) files.push(f)
    })
    walk(path.join(__dirname, '..', 'src'))
    for (const f of files) {
      const s = fs.readFileSync(f, 'utf8')
      for (const r of RETIRED_DOCS_LINKS) {
        assert.ok(!s.includes(`'${r.source}'`) && !s.includes(`"${r.source}"`), `${f} links ${r.source}`)
      }
      assert.ok(!s.includes('api.shield.fluxlabs.net/docs'), `${f} links the API docs host`)
    }
  })
})
