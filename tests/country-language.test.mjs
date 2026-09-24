import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detectLanguage, languageForCountry } from '../lib/country-language.ts';

test('only Turkey selects Turkish; other and unknown countries select English', () => {
  assert.equal(languageForCountry('TR'), 'tr');
  assert.equal(languageForCountry('tr'), 'tr');
  for (const country of ['DE', 'US', 'GB', 'XX', '', null, undefined, 90]) assert.equal(languageForCountry(country), 'en');
});

test('browser lookup uses the caller IP endpoint and does not send credentials', async () => {
  for (const [country, expected] of [['TR', 'tr'], ['DE', 'en']]) {
    const result = await detectLanguage(async (url, options) => {
      assert.equal(url, 'https://api.country.is/');
      assert.equal(options.credentials, 'omit');
      assert.equal(options.cache, 'no-store');
      return Response.json({ country });
    });
    assert.equal(result, expected);
  }
});

test('network, HTTP, JSON and missing-country failures fall back to English', async () => {
  for (const fetcher of [
    async () => { throw new Error('Network unavailable'); },
    async () => new Response('Rate limited', { status: 429 }),
    async () => new Response('invalid json'),
    async () => Response.json({}),
    async () => Response.json(null),
  ]) assert.equal(await detectLanguage(fetcher), 'en');
});

test('a hung request settles to English and is aborted', async () => {
  let signal;
  const result = await detectLanguage(async (_url, options) => {
    signal = options.signal;
    return new Promise(() => {});
  }, 20);
  assert.equal(result, 'en');
  assert.equal(signal.aborted, true);
});
