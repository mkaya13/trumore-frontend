'use client';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useLanguage } from '../lib/i18n';
export function WalletButton({ className = 'nav-wallet' }: { className?: string }) {
  const { t } = useLanguage();
  return <ConnectButton.Custom>{({ account, chain, openConnectModal, openAccountModal, openChainModal, mounted }) => {
    const ready = mounted; const connected = ready && account && chain;
    return <button className={`${className} wallet-control`} onClick={connected ? (chain.unsupported ? openChainModal : openAccountModal) : openConnectModal} disabled={!ready}>
      {!connected ? <><span>{t('connect')}</span><i aria-hidden="true">↗</i></> : chain.unsupported ? <><span>{t('switchNetwork')}</span><i aria-hidden="true">↗</i></> : <><span className="nav-network">{chain.name}</span><span>{account.displayName}</span></>}
    </button>;
  }}</ConnectButton.Custom>;
}
