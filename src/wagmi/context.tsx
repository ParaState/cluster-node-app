import { ReactNode } from 'react';
import { State, WagmiProvider } from 'wagmi';
import { createAppKit } from '@reown/appkit/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { CONFIG } from '@/global-config';
import { wagmiAdapter, wagmiNetworks, appkitMetadata } from '@/wagmi/config';

// Setup queryClient
const queryClient = new QueryClient();

if (!CONFIG.projectId) throw new Error('Project ID is not defined');

// Create modal
createAppKit({
  adapters: [wagmiAdapter],
  networks: wagmiNetworks as any,
  metadata: appkitMetadata,
  projectId: CONFIG.projectId,
  termsConditionsUrl: 'https://www.safestake.xyz/assets/terms-of-use.pdf',
});

export function ContextProvider({ children, initialState }: { children: ReactNode; initialState?: State }) {
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig} initialState={initialState}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
