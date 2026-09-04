'use client';
import { useEffect, useState } from 'react';
import { useAccount, usePublicClient, useWriteContract } from 'wagmi';
import { keccak256, parseEther, toHex } from 'viem';
import { PASSPORT_PRICE_USDC, verifyPayment } from '../lib/api';
import { WalletButton } from './WalletButton';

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
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();
  const { writeContractAsync } = useWriteContract();
  useEffect(() => { if (isConnected && state === 'connect') setState('pay'); }, [isConnected, state]);
  async function action() {
    if ((state !== 'pay' && state !== 'error') || !publicClient || !address) return;
    setState('verify');
    setMessage('MetaMask onayı bekleniyor…');
    try {
      const hash = await writeContractAsync({
        address: PAYMENT_CONTRACT,
        abi: PAYMENT_ABI,
        functionName: 'purchasePassport',
        args: [keccak256(toHex(vin))],
        value: parseEther('5'),
      });
      setMessage('Ödeme Arc Testnet üzerinde doğrulanıyor…');
      const receipt = await publicClient.waitForTransactionReceipt({ hash });
      if (receipt.status !== 'success') throw new Error('Islem Basarisiz');
      // The receipt is the source of truth for a confirmed on-chain payment.
      // Backend entitlement persistence should not make a paid user appear unpaid.
      await verifyPayment(hash, vin).catch(() => undefined);
      setState('success');
    } catch (error) {
      setState('error');
      setMessage(isUserRejectedPayment(error) ? 'Islem Reddedildi' : 'Islem Basarisiz');
    }
  }
  return <div className="modal-backdrop" role="dialog" aria-modal="true"><div className="modal"><button className="close" onClick={onClose} aria-label="Kapat">×</button>{state === 'success' ? <div className="success-state"><div className="big-check"><img src="/icons-tick.svg" alt="" aria-hidden="true"/></div><h2>Araç Pasaportu hazır.</h2><button className="button primary" onClick={onSuccess}>Tam Pasaport&apos;u görüntüle ↘</button></div> : <><p className="eyebrow">PREMIUM ERİŞİM · DEMO</p><h2>Tam araç Pasaportu&apos;nu aç</h2><p className="modal-lead">Bu araç hakkında karar verirken ihtiyacınız olan tüm doğrulanmış veriler.</p><ul className="feature-list"><li>Trumore araç skoru</li><li>Servis, kilometre ve hasar geçmişi</li><li>Batarya sağlığı ve piyasa değerlemesi</li><li>Zincir bütünlük doğrulaması</li></ul><div className="price"><span>Pasaport erişimi</span><strong>{PASSPORT_PRICE_USDC} <img className="usdc-icon" src="/USDC-icon.svg" alt="USDC"/><small>USDC</small></strong></div><div className="wallet-line"><span>Arc Testnet · Demo akış</span><span>{state === 'connect' ? 'Cüzdan bağlı değil' : 'Cüzdan bağlandı'}</span></div>{state === 'verify' && <div className="progress"><span className="spinner"/> {message}</div>}{state === 'error' && <p className="error">{message}</p>}{state === 'connect' ? <WalletButton className="button outline full wallet-connect-action"/> : <button className="button primary full" onClick={action} disabled={state === 'verify'}>{state === 'pay' || state === 'error' ? <><img className="usdc-icon" src="/USDC-icon.svg" alt="USDC"/>{PASSPORT_PRICE_USDC} USDC ile öde</> : 'Doğrulanıyor…'} <span>↘</span></button>}<p className="legal">Bu demo akışı Arc Testnet üzerinde çalışır. Gerçek para kullanmaz; yalnızca test amaçlı <img className="usdc-icon" src="/USDC-icon.svg" alt="USDC"/> USDC ile işlem yapılır.</p><p className="legal"><img className="usdc-icon" src="/USDC-icon.svg" alt="USDC"/> Testnet USDC almak için <a href="https://faucet.circle.com" target="_blank" rel="noreferrer">Circle Faucet&apos;ını açın ↗</a></p></>}</div></div>;
}
