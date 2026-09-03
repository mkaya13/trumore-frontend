'use client';
import Link from 'next/link';
import { useState } from 'react';
import { WalletButton } from './WalletButton';
export function Shell({children}:{children:React.ReactNode}) { const [open,setOpen]=useState(false); return <><header className="nav"><Link className="brand" href="/"><span className="brand-mark">T</span><span>TRUMORE<small>ARAÇ PASAPORTU</small></span></Link><nav className={open?'nav-links is-open temporarily-hidden':'nav-links temporarily-hidden'}><Link href="/#lookup">Araç sorgula</Link><Link href="/my-vehicles">Araçlarım</Link><Link href="/about">Nasıl çalışır?</Link><WalletButton/></nav><button aria-label="Menüyü aç" className="menu" onClick={()=>setOpen(!open)}>☰</button></header>{children}<footer><span>TRUMORE <b>ARAÇ PASAPORTU</b></span><small className="copyright">© 2026 TriO Blockchain Labs. All rights reserved.</small></footer></> }
