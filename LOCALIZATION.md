# Country-based language

- The browser calls `https://api.country.is/` once per full page load. The service locates the visitor's public IP, including on localhost. No API key or Render country header is required.
- Country `TR` selects Turkish. All other countries select English.
- HTTP/network failures, malformed results, blocked requests and a four-second timeout select English.
- A short bilingual loading screen avoids showing a mixture of languages before detection completes. Locale stays fixed during client-side navigation and payment.
- The old `trumore-language` localStorage value is ignored. There is no language switcher and no browser-language override.
- VPN/proxy users are located using their public exit IP. A full reload performs a fresh lookup after changing networks.
- Country.is receives the visitor IP for this lookup; the app sends no wallet details, VIN, cookies, or referrer. It is an external availability dependency; failures use the English fallback.

## Translation files

`lib/i18n.tsx` contains the original TR/EN dictionary and language context. `lib/translations.ts` contains paired TR/EN labels for the complete report, payment, wallet, consent and preview UI. React renders translated text; browser DOM translation is not used. RainbowKit's locale is selected from the same context. The separate MetaMask extension uses its own language setting.

Timeline dates are ISO values in `lib/api.ts`; the UI formats them and numbers with `tr-TR` or `en-GB`. VINs, addresses, hashes, vehicle/color names, TRY valuations and the 5 USDC payment amount retain their original meaning.

## Checks

On Node 22.6 or later:

```sh
node --experimental-strip-types --test tests/country-language.test.mjs
npm run typecheck
npm run lint
```

Browser checks should mock the Country.is response with `TR`, `DE`, and a failed request. Check lookup, locked/unlocked passport, payment connect/pay/pending/rejected/success states, verification return navigation, and mobile layout. Old stored language choices must have no effect.

To change language selection later, replace `detectLanguage`/`LanguageProvider`; the paired dictionaries and translated pages can remain. No backend or blockchain configuration is involved.
