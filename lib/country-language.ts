export type Language = 'tr' | 'en';

export function languageForCountry(country: unknown): Language {
  return typeof country === 'string' && country.toUpperCase() === 'TR' ? 'tr' : 'en';
}

// This request must run in the browser: the caller's IP is the visitor's IP.
// A server-side request without an explicit visitor IP would locate Render instead.
export async function detectLanguage(fetcher: typeof fetch = fetch, timeoutMs = 4000): Promise<Language> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      (async () => {
        const response = await fetcher('https://api.country.is/', {
          signal: controller.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
        });
        if (!response.ok) return 'en' as const;
        const data: unknown = await response.json();
        return languageForCountry(data && typeof data === 'object' && 'country' in data ? data.country : null);
      })(),
      new Promise<Language>(resolve => { timer = setTimeout(() => { controller.abort(); resolve('en'); }, timeoutMs); }),
    ]);
  } catch {
    return 'en';
  } finally {
    clearTimeout(timer);
  }
}
