'use client';
import { useState } from 'react';
import { useLanguage } from '../../../lib/i18n';

export default function Consent({ params }: { params: { vin: string } }) {
  const [granted, setGranted] = useState(false);
  const [connected, setConnected] = useState(false);
  const { t } = useLanguage();
  return <main className="page centered"><div className="consent-card">
    <p className="eyebrow cyan">{t('sellerConsent')} · {params.vin.slice(0, 8)}…</p><h1>{t('shareHistory')}<br/><i>{t('shareAccent')}</i></h1><p>{t('consentLead')}</p>
    <div className="scope">{['serviceHistory', 'mileageRecords', 'replacedParts', 'damageHistory', 'batteryData'].map(key => <label key={key}><img className="inline-tick" src="/icons-tick.svg" alt="" aria-hidden="true"/>{t(key)}</label>)}</div>
    <div className="consent-note">🔒 {t('consentPrivacy')}</div>
    <button className="button primary full" onClick={() => connected ? setGranted(true) : setConnected(true)}><span>{t(granted ? 'consentActive' : connected ? 'signWallet' : 'connect')}</span>{granted && <img className="inline-tick" src="/icons-tick.svg" alt="" aria-hidden="true"/>}<span>↘</span></button>
    {granted && <p className="good-copy">{t('consentSaved')}</p>}
  </div></main>;
}
