'use client';

import { Suspense } from 'react';
import MainLayout from '@/layouts/main';
import { ClusterBoundGuard } from '@/components/auth';
import { LoadingScreen } from '@/components/loading-screen';
import WalletAuthGuard from '@/components/auth/wallet-auth-guard';
import ValidatorPollingTxPage from '@/pages/validator/validator-polling-tx';

function WalletAndInitiatorBoundGuard({ children }: { children: React.ReactNode }) {
  return (
    <WalletAuthGuard>
      <ClusterBoundGuard>{children}</ClusterBoundGuard>
    </WalletAuthGuard>
  );
}

export default function ValidatorPollingTxPageRoute() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingScreen />}>
        <WalletAndInitiatorBoundGuard>
          <ValidatorPollingTxPage />
        </WalletAndInitiatorBoundGuard>
      </Suspense>
    </MainLayout>
  );
}
