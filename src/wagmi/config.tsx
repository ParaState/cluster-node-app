import { hoodi, mainnet } from '@reown/appkit/networks';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';

import { CONFIG } from '@/global-config';

// Get projectId at https://cloud.walletconnect.com

if (!CONFIG.projectId) throw new Error('Project ID is not defined');

export const appkitMetadata = {
  name: 'SafeStake',
  description: 'SafeStake',
  url: 'https://www.safestake.xyz', // origin must match your domain & subdomain
  icons: ['https://www.safestake.xyz/assets/logo-single.svg'],
};

const hoodiWithRpc = {
  ...hoodi,
  rpcUrls: {
    default: { http: ['https://0xrpc.io/hoodi', 'https://rpc.hoodi.ethpandaops.io'] },
  },
};

export const wagmiNetworks = CONFIG.networkId === mainnet.id ? [mainnet] : [hoodiWithRpc];

// Create wagmiConfig
export const wagmiAdapter = new WagmiAdapter({
  networks: wagmiNetworks, // required
  projectId: CONFIG.projectId, // required
});
