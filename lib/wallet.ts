export const ARC_TESTNET = {
  chainId: '0x4cfb72',
  chainName: 'Arc Testnet',
  nativeCurrency: { name: 'USDC', symbol: 'USDC', decimals: 18 },
  rpcUrls: [process.env.NEXT_PUBLIC_ARC_TESTNET_RPC_URL || 'https://rpc.testnet.arc.io'],
  blockExplorerUrls: [process.env.NEXT_PUBLIC_ARC_TESTNET_EXPLORER_URL || 'https://testnet.arcscan.app'],
} as const;
export type EthereumProvider = { request: (args: { method: string; params?: unknown[] }) => Promise<unknown>; on?: (event: string, handler: (...args: unknown[]) => void) => void; removeListener?: (event: string, handler: (...args: unknown[]) => void) => void };
export function getProvider() { return (window as Window & { ethereum?: EthereumProvider }).ethereum; }
export function shortenAddress(address: string) { return `${address.slice(0, 6)}…${address.slice(-4)}`; }
export async function connectMetaMask() {
  const provider = getProvider();
  if (!provider) throw new Error('MetaMask bulunamadı.');
  try { await provider.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: ARC_TESTNET.chainId }] }); }
  catch (error) { if ((error as { code?: number }).code !== 4902) throw error; await provider.request({ method: 'wallet_addEthereumChain', params: [ARC_TESTNET] }); }
  const accounts = await provider.request({ method: 'eth_requestAccounts' }) as string[];
  if (!accounts[0]) throw new Error('Cüzdan bağlantısı tamamlanamadı.');
  return accounts[0];
}
