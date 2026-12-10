'use client';
import type { Vehicle } from '../lib/data';
import { useLanguage } from '../lib/i18n';

export function CertifiedBadge() {
  const { t, date, locale } = useLanguage();
  return <div className="certified"><img className="certified-tick" src="/icons-tick.svg" alt="" aria-hidden="true"/><b>TRUMORE<br/>{t('verified')}</b><small>{date('2026-08-30').toLocaleUpperCase(locale)}</small></div>;
}

export function PassportPreview({ vehicle, onPurchase, lookup = false }: { vehicle: Vehicle; onPurchase: () => void; lookup?: boolean }) {
  const { t, number } = useLanguage();
  const signals = [t('serviceCount', { count: vehicle.services }), vehicle.repairs ? t('repairCount', { count: vehicle.repairs }) : t('noDamage'), t('mileageAvailable'), t('batteryAvailable')];
  const heading = <><p className="eyebrow cyan">{t('found')} <img className="tick-icon" src="/icons-tick.svg" alt="" aria-hidden="true"/><span className="found-vin">· {vehicle.vin}</span></p>{lookup ? <h2>{vehicle.model} <span>{vehicle.trim}</span></h2> : <h1>{vehicle.model} <i>{vehicle.trim}</i></h1>}<p>{vehicle.year} · {number(vehicle.km)} km · {vehicle.color}</p></>;
  return <section className={lookup ? 'preview' : 'report'}>
    <div className={lookup ? 'preview-head' : 'report-header'}><div>{heading}</div>{lookup ? <div className="preview-badge">{t('free')}<br/><b>{t('preview')}</b></div> : <CertifiedBadge/>}</div>
    <div className="signals">{signals.map((text, index) => <div key={index}><img className="tick-icon" src="/icons-tick.svg" alt="" aria-hidden="true"/>{text}</div>)}</div>
    <div className="locked-grid">{['vehicleScore', 'detailedService', 'damageRepair', 'batteryHealth', 'valuation', 'fullTimeline'].map(key => <div className="locked" key={key}><img className="locked-icon" src="/icon-lock.svg" alt="" aria-hidden="true"/><b>{t(key)}</b><small>{t('locked')}</small></div>)}</div>
    <div className="preview-cta"><div><strong>{t('knowVehicle')}</strong><span>{t('permanentAccess')}</span></div><button className="button primary" onClick={onPurchase}>{t('unlock')} <b><img className="usdc-icon" src="/USDC-icon.svg?v=2" alt="USDC"/>5 USDC ↘</b></button></div>
  </section>;
}
