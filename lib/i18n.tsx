'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { detectLanguage, type Language } from './country-language';
import { labels } from './translations';

export type { Language } from './country-language';
type Values = Record<string, string | number>;

const translations: Record<Language, Record<string, string>> = {
  tr: {
    navLookup: 'Araç sorgula', navVehicles: 'Araçlarım', navAbout: 'Nasıl çalışır?', connect: 'Cüzdanı bağla',
    footerBrand: 'ARAÇ PASAPORTU', homeEyebrow: 'TRUMORE ARAÇ PASAPORTU', homeTitle: 'Aracın geçmişine değil,', homeTitleAccent: 'doğrulanmış geçmişine güven.', homeLead: 'İkinci el Togg aracınızın doğrulanmış geçmişini; servis, kilometre ve batarya verileriyle tek bir yerde keşfedin.', lookupCta: 'Bir araç sorgula', previewEyebrow: 'ÜCRETSİZ ÖN İZLEME', previewTitle: 'Bir aracın hikâyesini', previewTitleAccent: 'bir dakikada keşfet.',
    vinLabel: 'Şasi numarası (VIN)', vinPlaceholder: 'Örn. NLMVA1A26P1000001', lookup: 'Geçmişi sorgula', checking: 'Kontrol ediliyor…', vinHint: 'VIN, aracınızın 17 karakterden oluşan şasi numarasıdır.', vinError: 'VIN tam olarak 17 karakter olmalı.', demos: 'Demo araçlar', chooseDemo: 'Test etmek için birini seçin',
    principle1: 'Bilgi asimetrisini azaltır.', principle1Text: 'Satın alma kararınızı tahminlerle değil, doğrulanmış araç kayıtlarıyla verin.', principle2: 'Veriyi anlamlı kılar.', principle2Text: 'Karmaşık servis ve batarya verileri, herkesin anlayabileceği bir araç skoruna dönüşür.', principle3: 'Bütünlüğü kanıtlar.', principle3Text: 'Raporun kendisi, ARC Testnet üzerinde attestation ile bağımsızca kontrol edilebilir.',
    aboutEyebrow: 'GÜVEN KATMANI', aboutTitle: 'Güven, verinin', aboutTitleAccent: 'ötesinde başlar.', aboutLead: 'Trumore Vehicle Passport, ikinci el Togg araçlarının OEM geçmişini; karar vermeyi kolaylaştıran, anlaşılır ve bağımsızca doğrulanabilir bir rapora dönüştürür.', data: 'Veri', meaning: 'Anlam', proof: 'Kanıt', aboutData: 'Servis, kilometre, onarım ve batarya sinyallerini tek bir hikâyede birleştiririz.', aboutMeaning: 'Karmaşık kayıtları araç skoru ve piyasa bağlamıyla karar desteğine çeviririz.', aboutProof: 'Rapor özeti ARC Testnet üzerinde attestation ile bağımsızca kontrol edilir.', aboutCta: 'Bir araç hakkında daha bilinçli karar verin.',
    garageEyebrow: 'TRUMORE GARAJ · DEMO', garageTitle: 'Araçlarım', garageLead: 'Passport erişimlerinizi ve demo cüzdan bakiyenizi yönetin.', balance: 'Cüzdan bakiyesi', testnetBalance: 'Arc Testnet USDC · Gerçek bir değer taşımaz.', faucet: 'Circle Faucet’ına git', demoVehicles: 'Demo araçlar', records: '10 kayıt',
    verifyEyebrow: 'ARC TESTNET DOĞRULAMASI', verifiedTitle: 'Rapor doğrulandı.', verifiedLead: 'Bu araç Passport’unun bütünlüğü, Trumore doğrulayıcısı tarafından zincir üzerinde doğrulanmıştır.', reportSummary: 'RAPOR ÖZETİ', viewOnArc: 'Arc Testnet üzerinde görüntüle', backPassport: 'Passport’a dön', loading: 'Doğrulama bilgileri yükleniyor…',
    paymentKicker: 'PREMIUM ERİŞİM · DEMO', paymentTitle: 'Tam araç Passport’unu aç', paymentLead: 'Bu araç hakkında karar verirken ihtiyacınız olan tüm doğrulanmış veriler.', paymentFeature1: 'Trumore araç skoru', paymentFeature2: 'Servis, kilometre ve hasar geçmişi', paymentFeature3: 'Batarya sağlığı ve piyasa değerlemesi', paymentFeature4: 'Zincir bütünlük doğrulaması', access: 'Pasaport erişimi', walletConnected: 'Cüzdan bağlandı', walletNotConnected: 'Cüzdan bağlı değil', pay: 'USDC ile öde', waitingWallet: 'MetaMask onayı bekleniyor…', verifyingPayment: 'Ödeme Arc Testnet üzerinde doğrulanıyor…', rejected: 'İşlem reddedildi', failed: 'İşlem başarısız', ready: 'Araç Pasaportu hazır.', openFull: 'Tam Pasaport’u görüntüle', testnetNotice: 'Bu demo akışı Arc Testnet üzerinde çalışır. Gerçek para kullanmaz; yalnızca test amaçlı USDC ile işlem yapılır.', faucetNotice: 'Testnet USDC almak için Circle Faucet’ını açın',
  },
  en: {
    navLookup: 'Search vehicle', navVehicles: 'My vehicles', navAbout: 'How it works?', connect: 'Connect wallet', footerBrand: 'VEHICLE PASSPORT', homeEyebrow: 'TRUMORE VEHICLE PASSPORT', homeTitle: 'Trust verified history,', homeTitleAccent: 'not just a vehicle story.', homeLead: 'Explore the verified history of your second-hand Togg with service, mileage, and battery data in one place.', lookupCta: 'Search a vehicle', previewEyebrow: 'FREE PREVIEW', previewTitle: 'Discover a vehicle’s story', previewTitleAccent: 'in one minute.', vinLabel: 'Chassis number (VIN)', vinPlaceholder: 'e.g. NLMVA1A26P1000001', lookup: 'Search history', checking: 'Checking…', vinHint: 'A VIN is your vehicle’s 17-character chassis number.', vinError: 'VIN must contain exactly 17 characters.', demos: 'Demo vehicles', chooseDemo: 'Choose one to test', principle1: 'Reduce information asymmetry.', principle1Text: 'Make purchase decisions with verified vehicle records, not assumptions.', principle2: 'Make data meaningful.', principle2Text: 'Turn complex service and battery data into an understandable vehicle score.', principle3: 'Prove integrity.', principle3Text: 'The report itself can be independently checked through attestation on ARC Testnet.', aboutEyebrow: 'TRUST LAYER', aboutTitle: 'Trust starts', aboutTitleAccent: 'beyond data.', aboutLead: 'Trumore Vehicle Passport turns OEM history for second-hand Togg vehicles into a clear, understandable, independently verifiable report.', data: 'Data', meaning: 'Meaning', proof: 'Proof', aboutData: 'We bring service, mileage, repair, and battery signals together in one story.', aboutMeaning: 'We turn complex records into decision support through vehicle scores and market context.', aboutProof: 'The report summary can be independently checked through attestation on ARC Testnet.', aboutCta: 'Make a more informed vehicle decision.', garageEyebrow: 'TRUMORE GARAGE · DEMO', garageTitle: 'My vehicles', garageLead: 'Manage your passport access and demo wallet balance.', balance: 'Wallet balance', testnetBalance: 'Arc Testnet USDC · No real-world value.', faucet: 'Open Circle Faucet', demoVehicles: 'Demo vehicles', records: '10 records', verifyEyebrow: 'ARC TESTNET VERIFICATION', verifiedTitle: 'Report verified.', verifiedLead: 'The integrity of this vehicle Passport was verified on-chain by the Trumore verifier.', reportSummary: 'REPORT SUMMARY', viewOnArc: 'View on Arc Testnet', backPassport: 'Back to Passport', loading: 'Loading verification details…', paymentKicker: 'PREMIUM ACCESS · DEMO', paymentTitle: 'Unlock the full vehicle Passport', paymentLead: 'All the verified data you need to make a decision about this vehicle.', paymentFeature1: 'Trumore vehicle score', paymentFeature2: 'Service, mileage, and damage history', paymentFeature3: 'Battery health and market valuation', paymentFeature4: 'On-chain integrity verification', access: 'Passport access', walletConnected: 'Wallet connected', walletNotConnected: 'Wallet not connected', pay: 'Pay with USDC', waitingWallet: 'Waiting for MetaMask approval…', verifyingPayment: 'Verifying payment on Arc Testnet…', rejected: 'Transaction rejected', failed: 'Transaction failed', ready: 'Vehicle Passport ready.', openFull: 'View full Passport', testnetNotice: 'This demo runs on Arc Testnet. No real money is used; transactions use testnet USDC only.', faucetNotice: 'Open Circle Faucet to get testnet USDC',
  },
};

type ContextValue = { language: Language; locale: string; t: (key: string, values?: Values) => string; number: (value: number) => string; date: (iso: string) => string };
const LanguageContext = createContext<ContextValue | null>(null);

let detectedLanguage: Promise<Language> | undefined;

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language | null>(null);
  useEffect(() => {
    let active = true;
    detectedLanguage ??= detectLanguage();
    detectedLanguage.then(value => { if (active) { document.documentElement.lang = value; setLanguage(value); } });
    return () => { active = false; };
  }, []);
  if (!language) return <main className="locale-loading" role="status"><span lang="tr">Yükleniyor…</span> / <span lang="en">Loading…</span></main>;
  const locale = language === 'tr' ? 'tr-TR' : 'en-GB';
  const t = (key: string, values?: Values) => { let text = labels[key]?.[language] || translations[language][key] || key; Object.entries(values || {}).forEach(([name, value]) => { text = text.replaceAll(`{${name}}`, String(value)); }); return text; };
  const number = (value: number) => value.toLocaleString(locale);
  const date = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
  return <LanguageContext.Provider value={{ language, locale, t, number, date }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() { const context = useContext(LanguageContext); if (!context) throw new Error('useLanguage must be used inside LanguageProvider'); return context; }
