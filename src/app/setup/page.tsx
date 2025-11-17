'use client';

import { Suspense } from 'react';
import SetupPage from '@/pages/setup';
import MainLayout from '@/layouts/main';
import { LoadingScreen } from '@/components/loading-screen';
import WalletAuthGuard from '@/components/auth/wallet-auth-guard';

export default function SetupPageRoute() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingScreen />}>
        <WalletAuthGuard>
          <SetupPage />
        </WalletAuthGuard>
      </Suspense>
    </MainLayout>
  );
}
