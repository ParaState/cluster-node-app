'use client';

import { Suspense } from 'react';
import ValidatorSelectOperatorsPage from '@/pages/validator/validator-select-operators';
import MainLayout from '@/layouts/main';
import { LoadingScreen } from '@/components/loading-screen';
import WalletAuthGuard from '@/components/auth/wallet-auth-guard';
import { ClusterBoundGuard } from '@/components/auth';

function WalletAndInitiatorBoundGuard({ children }: { children: React.ReactNode }) {
  return (
    <WalletAuthGuard>
      <ClusterBoundGuard>{children}</ClusterBoundGuard>
    </WalletAuthGuard>
  );
}

export default function ValidatorSelectOperatorsPageRoute() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingScreen />}>
        <WalletAndInitiatorBoundGuard>
          <ValidatorSelectOperatorsPage />
        </WalletAndInitiatorBoundGuard>
      </Suspense>
    </MainLayout>
  );
}
