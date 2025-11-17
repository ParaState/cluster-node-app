'use client';

import { Suspense } from 'react';
import ValidatorGenerateConfirmPage from '@/pages/validator/validator-generate-confirm';
import MainLayout from '@/layouts/main';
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

export default function ValidatorGenerateConfirmPageRoute() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingScreen />}>
        <WalletAndInitiatorBoundGuard>
          <TokenInfoGuard>
            <ValidatorGenerateConfirmPage />
          </TokenInfoGuard>
        </WalletAndInitiatorBoundGuard>
      </Suspense>
    </MainLayout>
  );
}
