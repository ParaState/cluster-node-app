import { CurrentFeeMode, IResponseValidatorStatusEnum } from '@/types';

const explorerUrl = process.env.NEXT_PUBLIC_EXPLORER_URL ?? '';
const networkId = parseInt(process.env.NEXT_PUBLIC_NETWORK_ID!, 0);

const launchpadLinkMap = {
  1: 'https://launchpad.ethereum.org/en/',
  17000: 'https://holesky.launchpad.ethereum.org/en/',
  560048: 'https://hoodi.launchpad.ethereum.org/en/',
};

const etherScanLinkMap = {
  1: 'https://etherscan.io',
  17000: 'https://holesky.etherscan.io',
  560048: 'https://hoodi.etherscan.io',
};

const etherScanLink = etherScanLinkMap[networkId as keyof typeof etherScanLinkMap]!;

export const CONFIG = {
  appName: 'SafeStake Cluster Node',
  appVersion: '',
  serverUrl: process.env.NEXT_PUBLIC_SERVER_URL ?? '',

  assetsDir: process.env.NEXT_PUBLIC_ASSETS_DIR ?? '',
  isStaticExport: JSON.parse(process.env.BUILD_STATIC_EXPORT ?? 'false'),

  clusterNodeApi: process.env.NEXT_PUBLIC_TARGET_URL ?? '',
  // eth network id
  networkId,
  // wallet connect
  projectId: `9ac0dcc3c38eb5b3d110681ddf4d3c22`,
  // env name
  envName: process.env.NEXT_PUBLIC_ENV_NAME ?? '',
  isDevnet: process.env.NEXT_PUBLIC_ENV_NAME === 'development',

  OPERATORS: {
    VALID_KEY_LENGTH: 44,
  },
  contractAddress: {
    token: process.env.NEXT_PUBLIC_TOKEN_CONTRACT_ADDRESS ?? '',
    network: process.env.NEXT_PUBLIC_NETWORK_CONTRACT_ADDRESS ?? '',
    registry: process.env.NEXT_PUBLIC_REGISTRY_CONTRACT_ADDRESS ?? '',
    operatorConfig: process.env.NEXT_PUBLIC_OPERATOR_CONFIG_CONTRACT_ADDRESS ?? '',
    clusterNode: process.env.NEXT_PUBLIC_CLUSTER_NODE_CONTRACT_ADDRESS ?? '',
    csmModule: process.env.NEXT_PUBLIC_CSM_MODULE_CONTRACT_ADDRESS ?? '',
    csmAccounting: process.env.NEXT_PUBLIC_CSM_ACCOUNTING_CONTRACT_ADDRESS ?? '',
    csmPermissionlessGate: process.env.NEXT_PUBLIC_CSM_PERMISSIONLESS_GATE_CONTRACT_ADDRESS ?? '',
    lidoWithdrawalAddress: process.env.NEXT_PUBLIC_LIDO_WITHDRAWAL_ADDRESS ?? '',
    lidoFeeRecipient: process.env.NEXT_PUBLIC_LIDO_FEE_RECIPIENT_ADDRESS ?? '',
  },

  routes: {
    home: '/',
    setup: '/setup',
    dashboard: '/dashboard',
    operator: {
      home: '/operator',
      operator: '/operator/:id',
      getOperator: (id: string) => `/operator/${id}`,
      verify: '/operator/verify',
    },
    clusterValidator: {
      home: '/cluster-validator',
      status: '/cluster-validator/:status',
      run: `/cluster-validator/${IResponseValidatorStatusEnum.ready}`,
      activate: `/cluster-validator/${IResponseValidatorStatusEnum.registered}`,
      deposit: `/cluster-validator/${IResponseValidatorStatusEnum.deposited}`,
      exit: `/cluster-validator/${IResponseValidatorStatusEnum.exited}`,
    },
    validator: {
      home: '/validator',
      create: '/validator/create',
      import: '/validator/import',
      email: '/validator/email',
      selectOperators: '/validator/select-operators',
      depositValidator: '/validator/deposit',
      success: '/validator/success',
      sync: '/validator/sync',
      slashingWarning: '/validator/slashing-warning',
      validatorRegistrationNetwork: '/validator/registration-network',
      validatorExit: '/validator/exit',
      validatorGenerateConfirm: '/validator/generate-confirm',
      validatorPollingTx: '/validator/polling-tx/:txid',
      getValidatorPollingTx: (txid: string) => `/validator/polling-tx/${txid}`,
      lidoCsmRegistration: '/validator/lido-csm-registration',
      // goValidatorExit: (pk: string) => `/validator/${pk}/exit`,
    },
  },

  // for external links
  links: {
    lidoCsm: 'https://operatorportal.lido.fi/modules/community-staking-module#block-d8e94f551b2e47029a54e6cedea914a7',
    lidoCsmHome: `https://operatorportal.lido.fi/modules/community-staking-module`,
    lidoFeeRecipient: `https://operatorportal.lido.fi/modules/community-staking-module#block-c72daec1bac741d596d88ab82d2e2041`,
    docs: `https://github.com/ParaState/SafeStakeOperator`,
    documentation: `https://github.com/ParaState/SafeStakeOperator/blob/main/docs/safestake-running-an-operator-node.md`,
    explorer: explorerUrl,
    validator: (pk: string) => `${explorerUrl}/validators/${pk}`,
    operator: (id: number) => `${explorerUrl}/operators/${id}`,
    notVerifiedLink: 'https://vote.safestake.xyz',
    launchpadLink: launchpadLinkMap[networkId as keyof typeof launchpadLinkMap]!,
    etherTxLink: (tx: string) => `${etherScanLink}/tx/${tx}`,
    etherAddressLink: (address: string) => `${etherScanLink}/address/${address}`,
    airdrop: `${explorerUrl}/airdrop`,
    airdropCriteria:
      'https://parastate-safestake-community.notion.site/SafeStake-Mainnet-Validator-Incentive-Program-VIP-2826f3f979604ba68bd8e6062168b1e3',
    referral: (address: string) => `${window.location.origin}/validator?ref=${address}`,
    uniswapLink:
      'https://app.uniswap.org/swap?chain=mainnet&inputCurrency=NATIVE&outputCurrency=0x29fa1fee0f4f0ab0e36ef7ab8d7a35439ec6be75',
  },

  GLOBAL_VARIABLE: {
    BLOCKS_PER_DAY: 6840,
    OPERATORS_PER_PAGE: 50,
    BLOCKS_PER_YEAR: 2462400,
    BLOCKS_PER_MONTH: 205200,
    VALIDATORS_PER_OPERATOR_LIMIT: 1,
    NUMBERS_OF_WEEKS_IN_YEAR: 52.1429,
  },

  maxKeyStoreFiles: 20,
  maxValidatorCount: 600,
  minimumBlocksValidatorShouldPay: 100,
  maxClaimValidatorCount: 800,
  currentFeeModeBlockMap: {
    [CurrentFeeMode.minimum]: 100,
    [CurrentFeeMode.month]: 205200,
    [CurrentFeeMode.year]: 2462400,
  },
  notVerifiedLink: 'https://vote.safestake.xyz',

  operatorThresholdList: [
    {
      threshold: 3,
      sharesNumber: 4,
    },
    // {
    //   threshold: 5,
    //   sharesNumber: 7,
    // },
  ],
};

export const navConfig = [
  // {
  //   title: 'Generate',
  //   path: config.routes.validator.selectOperators,
  // },
  {
    title: 'Validators',
    path: CONFIG.routes.clusterValidator.home,
    auth: true,
    children: [
      {
        title: 'Generate',
        path: CONFIG.routes.validator.selectOperators,
      },
      {
        title: 'Run',
        path: CONFIG.routes.clusterValidator.run,
      },
      {
        title: 'Activate',
        path: CONFIG.routes.clusterValidator.activate,
      },
      {
        title: 'Exit',
        path: CONFIG.routes.clusterValidator.deposit,
      },
    ],
  },

  // {
  //   title: 'Docs',
  //   path: config.links.docs,
  //   auth: false,
  // },
  // {
  //   title: 'Setup',
  //   path: config.routes.setup,
  //   auth: true,
  // },
  {
    title: 'Explorer',
    path: CONFIG.links.explorer,
    auth: false,
  },
];

console.log(CONFIG.networkId);
