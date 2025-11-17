import { erc20Abi } from 'viem';

import { CONFIG } from '@/global-config';
import CSModuleAbi from '@/abis/lido/CSModule.json';
import CSAccountingAbi from '@/abis/lido/CSAccounting.json';
import SafeStakeNetworkV4Abi from '@/abis/SafeStakeNetworkV4';
import SafeStakeRegistryV3Abi from '@/abis/SafeStakeRegistryV3';
import SafeStakeClusterNodeAbi from '@/abis/SafeStakeClusterNode';
import SafeStakeOperatorConfigAbi from '@/abis/SafeStakeOperatorConfig';
// import PermissionlessGateAbi from '@/abis/lido/PermissionlessGate.json';

export const erc20Contract = {
  abi: erc20Abi,
  address: CONFIG.contractAddress.token,
} as const;

export const networkContract = {
  abi: SafeStakeNetworkV4Abi,
  address: CONFIG.contractAddress.network,
} as const;

export const registryContract = {
  abi: SafeStakeRegistryV3Abi,
  address: CONFIG.contractAddress.registry,
} as const;

export const operatorConfigContract = {
  abi: SafeStakeOperatorConfigAbi,
  address: CONFIG.contractAddress.operatorConfig,
} as const;

export const clusterNodeContract = {
  abi: SafeStakeClusterNodeAbi,
  address: CONFIG.contractAddress.clusterNode,
} as const;

export const csmModuleContract = {
  abi: CSModuleAbi,
  address: CONFIG.contractAddress.csmModule,
} as const;

export const csmAccountingContract = {
  abi: CSAccountingAbi,
  address: CONFIG.contractAddress.csmAccounting,
} as const;

// export const csmPermissionlessGateContract = {
//   abi: PermissionlessGateAbi,
//   address: config.contractAddress.csmPermissionlessGate,
// } as const;
