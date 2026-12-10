import type { Metadata } from 'next';
import './globals.css';
import './wallet.css';
import './flow.css';
import { Shell } from '../components/Shell';
import { Providers } from '../components/Providers';
import { LanguageProvider } from '../lib/i18n';

export const metadata: Metadata = { title: 'Trumore Vehicle Passport', description: 'Doğrulanmış araç geçmişi.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" translate="no"><body><LanguageProvider><Providers><Shell>{children}</Shell></Providers></LanguageProvider></body></html>;
}
