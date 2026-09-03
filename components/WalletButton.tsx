'use client';
import { ConnectButton } from '@rainbow-me/rainbowkit';
export function WalletButton({ className = 'nav-wallet' }: { className?: string }) {
  return <ConnectButton.Custom>{({ account, chain, openConnectModal, openAccountModal, openChainModal, mounted }) => {
    const ready = mounted; const connected = ready && account && chain;
    return <button className={className} onClick={connected ? (chain.unsupported ? openChainModal : openAccountModal) : openConnectModal} disabled={!ready}>
      {!connected ? <>Cüzdanı bağla <i>↗</i></> : chain.unsupported ? <>Ağı değiştir <i>↗</i></> : <><span className="nav-network">{chain.name}</span>{account.displayName}</>}
    </button>;
  }}</ConnectButton.Custom>;
}
