'use client';
import '@rainbow-me/rainbowkit/styles.css';
import { getDefaultConfig, RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { defineChain } from 'viem';

export const arcTestnet = defineChain({
  id: 5042002,
  name: 'Arc Testnet',
  nativeCurrency: { name: 'USDC', symbol: 'USDC', decimals: 18 },
  rpcUrls: { default: { http: [process.env.NEXT_PUBLIC_ARC_TESTNET_RPC_URL || 'https://rpc.testnet.arc.io'] } },
  blockExplorers: { default: { name: 'ArcScan', url: process.env.NEXT_PUBLIC_ARC_TESTNET_EXPLORER_URL || 'https://testnet.arcscan.app' } },
  testnet: true,
});

const config = getDefaultConfig({
  appName: 'Trumore Vehicle Passport',
  projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_ID || 'trumore-demo-project-id',
  chains: [arcTestnet],
  ssr: true,
});
const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return <WagmiProvider config={config}><QueryClientProvider client={queryClient}><RainbowKitProvider>{children}</RainbowKitProvider></QueryClientProvider></WagmiProvider>;
}
