'use client';
import Link from 'next/link';
import { WalletButton } from './WalletButton';
export function Shell({children}:{children:React.ReactNode}) { return <><header className="nav"><Link className="brand" href="/"><span className="brand-mark">T</span><span>TRUMORE<small>ARAÇ PASAPORTU</small></span></Link><nav className="nav-links temporarily-hidden"><Link href="/#lookup">Araç sorgula</Link><Link href="/my-vehicles">Araçlarım</Link><Link href="/about">Nasıl çalışır?</Link><WalletButton/></nav><WalletButton className="mobile-wallet"/></header>{children}<footer><span>TRUMORE <b>ARAÇ PASAPORTU</b></span><small className="copyright">© 2026 TriO Blockchain Labs. All rights reserved.</small></footer></> }
