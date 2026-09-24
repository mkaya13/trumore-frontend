'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { buildDemoPassport, getVerificationDetails, type VerificationDetails } from '../../../lib/api';
import { getVehicle } from '../../../lib/data';
import { useLanguage } from '../../../lib/i18n';

export default function Verify({ params }: { params: { vin: string } }) {
  const { t } = useLanguage();
  const vehicle = getVehicle(params.vin);
  const fallback = vehicle ? buildDemoPassport(vehicle).blockchain : { hash: '0x7b4c…91e2', status: 'Blockchain Verified', explorer: '' };
  const [details, setDetails] = useState<VerificationDetails>({ hash: fallback.hash, version: 1, verified: true, status: fallback.status, transactionHash: null });

  useEffect(() => {
    getVerificationDetails(params.vin).then(setDetails).catch(() => undefined);
  }, [params.vin]);

  const explorerBase = (process.env.NEXT_PUBLIC_ARC_TESTNET_EXPLORER_URL || 'https://testnet.arcscan.app/').replace(/\/$/, '');
  const explorerUrl = details.transactionHash
    ? `${explorerBase}/tx/${details.transactionHash}`
    : `${explorerBase}/address/${process.env.NEXT_PUBLIC_VEHICLE_PASSPORT_CONTRACT_ADDRESS || process.env.NEXT_PUBLIC_PAYMENT_CONTRACT_ADDRESS || '0x5e2098F755FC1368c53406D044Ad9dfD4015Ea8B'}`;

  return <main className="page centered"><div className="verify-card">
    <div className="big-check"><img src="/icons-tick.svg" alt="" aria-hidden="true" /></div>
    <p className="eyebrow cyan">{t('verifyEyebrow')}</p>
    <h1>{t('verifiedTitle')}</h1>
    <p>{t('verifiedLead')}</p>
    <div className="hash"><span>{t('reportSummary')}</span><a href={explorerUrl} target="_blank" rel="noreferrer" title={t('viewOnArc')}><b>{details.hash}</b></a></div>
    <Link className="button primary" href={`/passport/${params.vin}?unlocked=1`}>{t('backPassport')} ↘</Link>
  </div></main>;
}
