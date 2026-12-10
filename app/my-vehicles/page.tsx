'use client';
import { useState } from 'react';
import { WalletButton } from '../../components/WalletButton';
import Link from 'next/link';
import { vehicles } from '../../lib/data';
import { useLanguage } from '../../lib/i18n';

export default function MyVehicles() {
  const [connected] = useState(false);
  const { t, number } = useLanguage();
  return <main className="page">
    <div className="page-heading"><div><p className="eyebrow cyan">{t('garageEyebrow')}</p><h1>{t('garageTitle')}</h1><p>{t('garageLead')}</p></div><WalletButton className="button outline"/></div>
    <div className="balance"><div><span className="eyebrow"><img className="usdc-icon" src="/USDC-icon.svg" alt="USDC"/> {t('usdcBalance')}</span><strong>{connected ? t('balance') : '—'} <img className="usdc-icon" src="/USDC-icon.svg" alt="USDC"/></strong><p>{t('testnetBalance')}</p></div><a className="button lime" href="https://faucet.circle.com" target="_blank" rel="noreferrer">{t('faucet')} ↗</a></div>
    <h2 className="section-title">{t('demoVehicles')} <span>{t('recordCount', { count: vehicles.length })}</span></h2>
    <div className="vehicle-list">{vehicles.slice(0, 4).map(v => <Link href={`/passport/${v.vin}`} className="vehicle-row" key={v.vin}><span className="vehicle-avatar">{v.model.slice(1, 3)}</span><span><b>Togg {v.model}</b><small>{v.trim} · {v.year}</small></span><span className="row-km">{number(v.km)} km</span><strong className={v.score < 70 ? 'warn' : ''}>{v.score}<small>/100</small></strong><span>↘</span></Link>)}</div>
  </main>;
}
