'use client';

import { Suspense } from 'react';
import ValidatorPage from '@/pages/validator';
import MainLayout from '@/layouts/main';
import { LoadingScreen } from '@/components/loading-screen';

export default function ValidatorHomePageRoute() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingScreen />}>
        <ValidatorPage />
      </Suspense>
    </MainLayout>
  );
}
