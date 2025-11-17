'use client';

import { Suspense } from 'react';
import LidoCSMRegistrationPage from '@/pages/validator/lido-csm-registration';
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

export default function LidoCSMRegistrationPageRoute() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingScreen />}>
        <WalletAndInitiatorBoundGuard>
          <LidoCSMRegistrationPage />
        </WalletAndInitiatorBoundGuard>
      </Suspense>
    </MainLayout>
  );
}
