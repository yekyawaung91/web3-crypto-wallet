'use client';

import { WalletProvider } from '@/components/providers/WalletProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Layout } from '@/components/layout/Layout';

export default function Home() {
  return (
    <ThemeProvider>
      <WalletProvider>
        <Layout />
      </WalletProvider>
    </ThemeProvider>
  );
}