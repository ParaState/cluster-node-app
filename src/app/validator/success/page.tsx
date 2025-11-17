'use client';

import { Suspense } from 'react';
import ValidatorSuccessPage from '@/pages/validator/validator-success';
import MainLayout from '@/layouts/main';
import { LoadingScreen } from '@/components/loading-screen';

export default function ValidatorSuccessPageRoute() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingScreen />}>
        <ValidatorSuccessPage />
      </Suspense>
    </MainLayout>
  );
}
