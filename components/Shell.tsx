'use client';
import Link from 'next/link';
import { WalletButton } from './WalletButton';
import { useLanguage } from '../lib/i18n';
export function Shell({children}:{children:React.ReactNode}) { const { t } = useLanguage(); return <><header className="nav"><Link className="brand" href="/"><span className="brand-mark">T</span><span>TRUMORE<small>{t('footerBrand')}</small></span></Link><nav className="nav-links temporarily-hidden"><Link href="/#lookup">{t('navLookup')}</Link><Link href="/my-vehicles">{t('navVehicles')}</Link><Link href="/about">{t('navAbout')}</Link><WalletButton/></nav><div className="mobile-nav-actions"><WalletButton className="mobile-wallet"/></div></header>{children}<footer><span>TRUMORE <b>{t('footerBrand')}</b></span><small className="copyright">© 2026 TriO Blockchain Labs. All rights reserved.</small></footer></> }
