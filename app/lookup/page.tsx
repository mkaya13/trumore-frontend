'use client';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { LookupForm } from '../../components/LookupForm';
import { lookupVin, type PassportPreviewDTO } from '../../lib/api';
import { PurchaseModal } from '../../components/PurchaseModal';
import { PassportPreview } from '../../components/PassportPreview';
import { useLanguage } from '../../lib/i18n';

export default function Lookup() {
  const { t } = useLanguage();
  return <Suspense fallback={<main className="page"><div className="empty">{t('searchLoading')}</div></main>}><LookupContent/></Suspense>;
}

function LookupContent() {
  const params = useSearchParams();
  const { t } = useLanguage();
  const [data, setData] = useState<PassportPreviewDTO | null>(null);
  const [error, setError] = useState(false);
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  useEffect(() => {
    let active = true;
    setData(null); setError(false);
    const vin = params.get('vin');
    if (vin) lookupVin(vin).then(value => { if (active) setData(value); }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [params]);
  return <main className="page">
    {!data && <><div className="page-intro"><p className="eyebrow cyan">{t('lookupEyebrow')}</p><h1>{t('lookupTitle')}<br/><i>{t('lookupAccent')}</i></h1><p>{t('lookupLead')}</p></div><LookupForm compact/></>}
    {error && <div className="empty error-box"><b>{t('notFound')}</b><span>{t('notFoundHelp')}</span></div>}
    {data && <><PassportPreview vehicle={data.vehicle} lookup onPurchase={() => setPurchaseOpen(true)}/><a className="button outline another-search" href="/#lookup">{t('anotherSearch')} ↘</a></>}
    {purchaseOpen && data && <PurchaseModal vin={data.vehicle.vin} onClose={() => setPurchaseOpen(false)} onSuccess={() => window.location.assign(`/passport/${data.vehicle.vin}?unlocked=1`)}/>}
  </main>;
}
