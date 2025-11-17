'use client';

import { Suspense } from 'react';
import ValidatorCreatePage from '@/pages/validator/validator-create';
import MainLayout from '@/layouts/main';
import { LoadingScreen } from '@/components/loading-screen';

export default function ValidatorCreatePageRoute() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingScreen />}>
        <ValidatorCreatePage />
      </Suspense>
    </MainLayout>
  );
}
