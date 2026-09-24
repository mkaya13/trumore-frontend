'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { getVehicle } from '../../../lib/data';
import { buildDemoPassport } from '../../../lib/api';
import { PurchaseModal } from '../../../components/PurchaseModal';
import { CertifiedBadge, PassportPreview } from '../../../components/PassportPreview';
import { useLanguage } from '../../../lib/i18n';

export default function Passport({ params }: { params: { vin: string } }) {
  const vin = params.vin;
  const vehicle = getVehicle(vin);
  const router = useRouter();
  const { t } = useLanguage();
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const searchParams = useSearchParams();
  const [unlocked, setUnlocked] = useState(searchParams.get('unlocked') === '1');
  if (!vehicle) return <main className="page"><div className="empty"><b>{t('passportNotFound')}</b><Link href="/#lookup">{t('newSearch')}</Link></div></main>;
  const report = buildDemoPassport(vehicle);
  return <main className="page report-page">
    {!unlocked ? <><div className="report-top"><a href="/#lookup" className="button outline">{t('anotherSearch')} ↘</a></div><PassportPreview vehicle={vehicle} onPurchase={() => setPurchaseOpen(true)}/></> : <FullReport report={report}/>}
    {purchaseOpen && <PurchaseModal vin={vin} onClose={() => setPurchaseOpen(false)} onSuccess={() => { setPurchaseOpen(false); setUnlocked(true); router.replace(`/passport/${vin}?unlocked=1`); }}/>}
  </main>;
}

function FullReport({ report }: { report: ReturnType<typeof buildDemoPassport> }) {
  const vehicle = report.vehicle;
  const { t, number, date, locale } = useLanguage();
  return <div className="report printable-report">
    <div className="report-header"><div><p className="eyebrow cyan">{t('homeEyebrow')}</p><h1>{vehicle.model} <i>{vehicle.trim}</i></h1><p>{vehicle.year} · {number(vehicle.km)} km · {t('chassis')} {vehicle.vin}</p></div><CertifiedBadge/></div>
    <div className="report-actions"><button className="button outline print-button" onClick={() => window.print()}>{t('pdf')} ↘</button><a href="/#lookup" className="button outline report-search-button">{t('anotherSearch')} ↘</a></div>
    <div className="report-grid">
      <section className="score-card"><div className="score-ring"><strong>{vehicle.score}</strong><small>/100</small></div><p className="eyebrow">{t('vehicleScore').toLocaleUpperCase(locale)}</p>
        <div className="bars">{['maintenance', 'mileage', 'damage', 'battery', 'service'].map((key, index) => <div key={key}><span>{t(key)}</span><div><i style={{ width: `${report.scoreBreakdown[index]}%` }}/></div><b>{report.scoreBreakdown[index]}</b></div>)}</div>
      </section>
      <section className="value-card"><p className="eyebrow">{t('estimatedValue')}</p><strong>₺{number(vehicle.value)}</strong><p>{t('expectedRange')}</p><b>₺{number(report.valuation.min)} — ₺{number(report.valuation.max)}</b><div className="confidence">{t('priceConfidence')} <span>{report.valuation.confidence}/100</span></div><small>{t('valuationDisclaimer')}</small></section>
    </div>
    <div className="report-columns">
      <section className="panel"><div className="panel-title"><h2>{t('mileageVerification')}</h2><span className="status good"><img className="inline-tick" src="/icons-tick.svg" alt="" aria-hidden="true"/>{t('consistent')}</span></div>
        <div className="mileage-line">{report.timeline.map((event, index) => <div key={event.date}><i/><span>{date(event.date)}</span><b>{number(event.km)} km</b>{index < report.timeline.length - 1 && <em/>}</div>)}</div>
        <p className="good-copy"><img className="inline-tick" src="/icons-tick.svg" alt="" aria-hidden="true"/>{t('mileageConsistent')}</p>
      </section>
      <section className="panel battery"><div className="panel-title"><h2>{t('batteryHealth')}</h2><span className="status good">{t('verified')}</span></div><div className="battery-value"><strong>{vehicle.battery}%</strong><span>{t('healthScore')}</span></div><div className="battery-track"><i style={{ width: `${vehicle.battery}%` }}/></div><div className="mini-stats"><span>{t('usableCapacity')}<b>{number(83.2)} kWh</b></span><span>{t('batteryAlerts')}<b>0</b></span></div></section>
    </div>
    <section className="panel timeline"><div className="panel-title"><h2>{t('serviceTimeline')}</h2><span>{t('recordCount', { count: report.timeline.length })}</span></div>
      {report.timeline.map(event => <article className="timeline-event" key={event.date}><i/><div><h3>{t(event.title)}</h3><p>{date(event.date)} · {number(event.km)} km</p><small><img className="inline-tick" src="/icons-tick.svg" alt="" aria-hidden="true"/>{t('manufacturerVerified')}</small></div></article>)}
    </section>
    <section className="blockchain"><p className="eyebrow cyan">{t('onChain')}</p><h2>{t('integrityVerified')}</h2><p>{t('integrityDescription')}</p><Link href={`/verify/${vehicle.vin}`} className="button lime">{t('verificationDetails')} ↘</Link></section>
  </div>;
}
