'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { vehicles } from '../lib/data';
import { useLanguage } from '../lib/i18n';
import { scenarioKeys } from '../lib/translations';

export function LookupForm({ compact = false }: { compact?: boolean }) {
  const [vin, setVin] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const router = useRouter();
  const { t } = useLanguage();
  const chooseDemo = (value: string) => { setVin(value); setError(false); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = vin.trim().toUpperCase();
    if (v.length !== 17) { setError(true); return; }
    setBusy(true);
    setTimeout(() => router.push(`/lookup?vin=${v}`), 500);
  };
  return <div className={compact ? 'lookup-box compact' : 'lookup-box'}>
    <form onSubmit={submit}><label htmlFor="vin">{t('vinLabel')}</label>
      <div className="vin-row"><input id="vin" value={vin} maxLength={17} onChange={e => { setVin(e.target.value.toUpperCase()); setError(false); }} placeholder={t('vinPlaceholder')} aria-describedby="vin-hint"/><button className="button primary" disabled={busy}><span>{t(busy ? 'checking' : 'lookup')}</span><span>↘</span></button></div>
      <p id="vin-hint" className="hint">{t('vinHint')}</p>{error && <p className="error" role="alert">{t('vinError')}</p>}
    </form>
    <div className="demo"><div><strong>{t('demos')}</strong><span className="muted">{t('chooseDemo')}</span></div><div className="demo-grid">{vehicles.map(v => <button type="button" key={v.vin} onClick={() => chooseDemo(v.vin)}><b>{v.model}</b><span>{t(scenarioKeys[v.scenario])}</span><small>{v.vin}</small><em>{v.score}</em></button>)}</div></div>
  </div>;
}
