'use client';
import { LookupForm } from '../components/LookupForm';
import { useLanguage } from '../lib/i18n';

export default function Home() {
  const { t } = useLanguage();
  return <main>
    <section className="hero"><div className="hero-copy"><p className="eyebrow cyan">{t('homeEyebrow')}</p><h1>{t('homeTitle')}<br/><i>{t('homeTitleAccent')}</i></h1><p className="hero-sub">{t('homeLead')}</p><a href="#lookup" className="button primary">{t('lookupCta')} <span>↘</span></a></div>
      <div className="hero-art" aria-label={t('artLabel')}><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="passport-card"><span>TRUMORE / 001</span><strong>{t('artVehicle')}<br/>{t('artPassport')}</strong><div className="passport-lines"/><small>{t('artHistory')}</small></div><div className="art-caption">{t('artTrust')}<br/>{t('artMotion')}<br/>{t('artAction')}</div></div>
    </section>
    <section id="lookup" className="lookup-section"><div><p className="eyebrow">{t('previewEyebrow')}</p><h2>{t('previewTitle')}<br/>{t('previewTitleAccent')}</h2></div><LookupForm/></section>
    <section className="principles">{[1, 2, 3].map(value => <div key={value}><span className="number">0{value}</span><h3>{t(`principle${value}`)}</h3><p>{t(`principle${value}Text`)}</p></div>)}</section>
  </main>;
}
