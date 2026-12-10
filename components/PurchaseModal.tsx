'use client';
import { useEffect, useState } from 'react';
import { useAccount, usePublicClient, useWriteContract } from 'wagmi';
import { keccak256, parseEther, toHex } from 'viem';
import { PASSPORT_PRICE_USDC, verifyPayment } from '../lib/api';
import { WalletButton } from './WalletButton';
import { useLanguage } from '../lib/i18n';

const PAYMENT_CONTRACT = (process.env.NEXT_PUBLIC_PAYMENT_CONTRACT_ADDRESS || '0xB8a0Ea35b54172eEb9aB8DA02dAC6e419C4fb4B2') as `0x${string}`;
const PAYMENT_ABI = [{ name: 'purchasePassport', type: 'function', stateMutability: 'payable', inputs: [{ name: 'vehicleId', type: 'bytes32' }], outputs: [] }] as const;

function isUserRejectedPayment(error: unknown) {
  const causes = [error, (error as { cause?: unknown })?.cause];
  return causes.some((cause) => {
    if (!cause || typeof cause !== 'object') return false;
    const details = cause as { code?: number | string; name?: string; shortMessage?: string; message?: string };
    const text = `${details.name || ''} ${details.shortMessage || ''} ${details.message || ''}`;
    return details.code === 4001 || details.code === 'ACTION_REJECTED' || /user rejected|user denied|request rejected|rejected the request/i.test(text);
  });
}

export function PurchaseModal({ vin, onClose, onSuccess }: { vin: string; onClose: () => void; onSuccess: () => void }) {
  const [state, setState] = useState<'connect' | 'pay' | 'verify' | 'success' | 'error'>('connect');
  const [message, setMessage] = useState('');
  const { t } = useLanguage();
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();
  const { writeContractAsync } = useWriteContract();
  useEffect(() => { if (isConnected && state === 'connect') setState('pay'); }, [isConnected, state]);
  async function action() {
    if ((state !== 'pay' && state !== 'error') || !publicClient || !address) return;
    setState('verify');
    setMessage('waitingWallet');
    try {
      const hash = await writeContractAsync({
        address: PAYMENT_CONTRACT, abi: PAYMENT_ABI, functionName: 'purchasePassport',
        args: [keccak256(toHex(vin))], value: parseEther('5'),
      });
      setMessage('verifyingPayment');
      const receipt = await publicClient.waitForTransactionReceipt({ hash });
      if (receipt.status !== 'success') throw new Error('Transaction failed');
      // A confirmed payment still unlocks the demo if backend persistence fails.
      await verifyPayment(hash, vin).catch(() => undefined);
      setState('success');
    } catch (error) {
      setState('error');
      setMessage(isUserRejectedPayment(error) ? 'rejected' : 'failed');
    }
  }
  return <div className="modal-backdrop" role="dialog" aria-modal="true"><div className="modal">
    <button className="close" onClick={onClose} aria-label={t('close')}>×</button>
    {state === 'success' ? <div className="success-state">
      <div className="big-check"><img src="/icons-tick.svg" alt="" aria-hidden="true"/></div>
      <h2>{t('ready')}</h2><button className="button primary" onClick={onSuccess}>{t('openFull')} ↘</button>
    </div> : <>
      <p className="eyebrow">{t('paymentKicker')}</p><h2>{t('paymentTitle')}</h2><p className="modal-lead">{t('paymentLead')}</p>
      <ul className="feature-list">{['paymentFeature1', 'paymentFeature2', 'paymentFeature3', 'paymentFeature4'].map(key => <li key={key}>{t(key)}</li>)}</ul>
      <div className="price"><span>{t('access')}</span><strong>{PASSPORT_PRICE_USDC} <img className="usdc-icon" src="/USDC-icon.svg" alt="USDC"/><small>USDC</small></strong></div>
      <div className="wallet-line"><span>Arc Testnet · {t('demoFlow')}</span><span>{t(state === 'connect' ? 'walletNotConnected' : 'walletConnected')}</span></div>
      {state === 'verify' && <div className="progress" role="status"><span className="spinner" aria-hidden="true"/><span>{t(message)}</span></div>}
      {state === 'error' && <p className="error" role="alert">{t(message)}</p>}
      {state === 'connect' ? <WalletButton className="button outline full wallet-connect-action"/> :
        <button className="button primary full" onClick={action} disabled={state === 'verify'}>
          {(state === 'pay' || state === 'error') && <img className="usdc-icon" src="/USDC-icon.svg" alt="USDC"/>}
          <span>{state === 'verify' ? t('verifying') : t('payAmount', { amount: PASSPORT_PRICE_USDC })}</span><span>↘</span>
        </button>}
      <p className="legal">{t('testnetNotice')}</p>
      <p className="legal"><img className="usdc-icon" src="/USDC-icon.svg" alt="USDC"/> {t('faucetIntro')} <a href="https://faucet.circle.com" target="_blank" rel="noreferrer">{t('faucetOpen')} ↗</a></p>
    </>}
  </div></div>;
}
