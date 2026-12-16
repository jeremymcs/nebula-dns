// Flux Shield - Pre-launch switch tests
'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const { showComingSoon, allowIndexing } = require('./launch-mode.js')

test('production shows coming soon and stays hidden until launch', () => {
  const env = { VERCEL_ENV: 'production' }
  assert.equal(showComingSoon(env), true)
  assert.equal(allowIndexing(env), false)
})

test('previews and local dev show the full site but stay hidden', () => {
  for (const env of [{ VERCEL_ENV: 'preview' }, {}]) {
    assert.equal(showComingSoon(env), false)
    assert.equal(allowIndexing(env), false)
  }
})

test('SITE_LAUNCHED=true turns both off', () => {
  const env = { VERCEL_ENV: 'production', SITE_LAUNCHED: 'true' }
  assert.equal(showComingSoon(env), false)
  assert.equal(allowIndexing(env), true)
})

test('COMING_SOON overrides the default before launch', () => {
  assert.equal(showComingSoon({ VERCEL_ENV: 'production', COMING_SOON: 'false' }), false)
  assert.equal(showComingSoon({ VERCEL_ENV: 'preview', COMING_SOON: 'true' }), true)
  assert.equal(showComingSoon({ COMING_SOON: 'true', SITE_LAUNCHED: 'true' }), false)
})
