'use client';

import { Suspense } from 'react';
import MyAccountPage from '@/pages/my-account';
import MainLayout from '@/layouts/main';
import { FixedHeader } from '@/components/common';
import { LoadingScreen } from '@/components/loading-screen';
import WalletAuthGuard from '@/components/auth/wallet-auth-guard';
import { TokenInfoGuard, ClusterBoundGuard } from '@/components/auth';

function WalletAndInitiatorBoundGuard({ children }: { children: React.ReactNode }) {
  return (
    <WalletAuthGuard>
      <ClusterBoundGuard>{children}</ClusterBoundGuard>
    </WalletAuthGuard>
  );
}

export default function ClusterValidatorStatusPage() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingScreen />}>
        <WalletAndInitiatorBoundGuard>
          <FixedHeader />
          <TokenInfoGuard>
            <MyAccountPage />
          </TokenInfoGuard>
        </WalletAndInitiatorBoundGuard>
      </Suspense>
    </MainLayout>
  );
}
