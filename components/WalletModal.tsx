'use client';
import { useState } from 'react';
import { connectMetaMask, getProvider } from '../lib/wallet';
import { useLanguage } from '../lib/i18n';

export function WalletModal({ onClose, onConnected }: { onClose: () => void; onConnected: (address: string) => void }) {
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const { t } = useLanguage();
  const installed = typeof window !== 'undefined' && Boolean(getProvider());
  async function connect() {
    setError(false); setBusy(true);
    try { onConnected(await connectMetaMask()); onClose(); }
    catch { setError(true); }
    finally { setBusy(false); }
  }
  return <div className="wallet-backdrop" role="presentation" onMouseDown={event => event.target === event.currentTarget && onClose()}><section className="wallet-modal" role="dialog" aria-modal="true" aria-labelledby="wallet-title">
    <button className="wallet-close" onClick={onClose} aria-label={t('close')}>×</button>
    <div className="wallet-sidebar"><p className="wallet-kicker">TRUMORE</p><h2 id="wallet-title">{t('connect')}</h2><p>{t('walletLead')}</p><span className="wallet-network">Arc Testnet · <img className="usdc-icon" src="/USDC-icon.svg" alt="USDC"/> USDC</span></div>
    <div className="wallet-options"><p className="wallet-section-title">{t('availableWallets')}</p><button className="wallet-option" onClick={connect} disabled={busy}><span className="wallet-icon">◆</span><span><strong>MetaMask</strong><small>{t(installed ? 'installed' : 'installExtension')}</small></span><b>↗</b></button>
      {!installed && <a className="wallet-install" href="https://metamask.io/download/" target="_blank" rel="noreferrer">{t('installMetaMask')} ↗</a>}
      {busy && <p className="wallet-status">{t('waitingWallet')}</p>}{error && <p className="wallet-error" role="alert">{t('connectionFailed')}</p>}<p className="wallet-fineprint">{t('walletPrivacy')}</p>
    </div>
  </section></div>;
}
