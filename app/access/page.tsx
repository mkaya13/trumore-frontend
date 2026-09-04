'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AccessPage() {
  const router = useRouter();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/access/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      if (!response.ok) throw new Error('Erişim kodu geçersiz.');
      router.replace('/');
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'İşlem başarısız.');
      setPin('');
    } finally {
      setBusy(false);
    }
  }

  return <main className="access-page"><section className="access-card">
    <div className="brand-mark access-mark">T</div>
    <p className="eyebrow cyan">TRUMORE ARAÇ PASAPORTU</p>
    <h1>Devam etmek için<br /><i>PIN kodunuzu girin.</i></h1>
    <p className="access-copy">Bu uygulama sınırlı erişimlidir. Size verilen PIN kodunu kullanın.</p>
    <form onSubmit={submit}>
      <label htmlFor="access-pin">PIN kodu</label>
      <input id="access-pin" type="password" inputMode="numeric" autoComplete="one-time-code" value={pin} onChange={event => setPin(event.target.value)} maxLength={32} required autoFocus />
      {error && <p className="access-error" role="alert">{error}</p>}
      <button className="button primary full" type="submit" disabled={busy}>{busy ? 'Kontrol ediliyor…' : 'Uygulamaya gir ↘'}</button>
    </form>
  </section></main>;
}
