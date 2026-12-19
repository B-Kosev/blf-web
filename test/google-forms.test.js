import test from 'node:test'
import assert from 'node:assert/strict'
import { getGoogleForm } from '../src/google-forms.js'

const responder = 'https://docs.google.com/forms/d/e/abc_123-xyz/viewform'

test('missing, malformed and non-responder URLs leave registration closed', () => {
  for (const value of [
    undefined, '', 'not a URL', 'http://forms.gle/example',
    'https://docs.google.com/forms/d/abc/edit',
    'https://docs.google.com.example.org/forms/d/e/abc/viewform',
    'https://forms.gle/',
  ]) {
    assert.equal(getGoogleForm(value), null)
  }
})

test('a responder link supports both embedding and opening in a new tab', () => {
  assert.deepEqual(getGoogleForm(responder), {
    href: responder,
    embedUrl: responder + '?embedded=true',
  })
})

test('preserves prefilled fields when given an embed link', () => {
  const url = responder + '?entry.123=BLF&embedded=true'
  assert.deepEqual(getGoogleForm(url), {
    href: responder + '?entry.123=BLF',
    embedUrl: url,
  })
})

test('short links open externally only', () => {
  const href = 'https://forms.gle/example'
  assert.deepEqual(getGoogleForm(href), { href, embedUrl: null })
})
