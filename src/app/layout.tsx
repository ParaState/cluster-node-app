import 'src/global.css';

import type { Metadata, Viewport } from 'next';

import { headers } from 'next/headers';
import { ContextProvider } from '@/wagmi';
import { Snackbar } from '@/components/snackbar';
import { MotionLazy } from '@/components/animate/motion-lazy';
import { GlobalConfigInit } from '@/components/global-config-init';
import { SettingsDrawer, defaultSettings, SettingsProvider } from 'src/components/settings';

import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

import { themeConfig, ThemeProvider } from 'src/theme';
import { ProgressBar } from '@/components/progress-bar';
import { primary } from 'src/theme/core/palette';

import { LidoSDKProvider } from '@/wagmi/lido-sdk';
import { JotaiProviders } from '@/components/jotai-providers';

import { CONFIG } from '@/global-config';
import { detectSettings } from 'src/components/settings/server';
// ----------------------------------------------------------------------

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: primary.main,
};

export const metadata: Metadata = {
  title: 'SafeStake Cluster Node',
  description: 'SafeStake Cluster Node',
  icons: [
    {
      rel: 'icon',
      url: '/favicon.ico',
      sizes: '16x16',
      type: 'image/x-icon',
    },
    {
      rel: 'icon',
      url: '/favicon/favicon-192x192.png',
      sizes: '192x192',
      type: 'image/png',
    },
  ],
};

// ----------------------------------------------------------------------

type RootLayoutProps = {
  children: React.ReactNode;
};

async function getAppConfig() {
  if (CONFIG.isStaticExport) {
    return {
      cookieSettings: undefined,
      dir: defaultSettings.direction,
    };
  } else {
    const [settings] = await Promise.all([detectSettings()]);

    return {
      cookieSettings: settings,
      dir: settings.direction,
    };
  }
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const appConfig = await getAppConfig();

  const headersObj = await headers();
  const cookies = headersObj.get('cookie');

  return (
    <html lang="en" dir={appConfig.dir} suppressHydrationWarning>
      <body>
        <ContextProvider cookies={cookies}>
          <InitColorSchemeScript
            modeStorageKey={themeConfig.modeStorageKey}
            attribute={themeConfig.cssVariables.colorSchemeSelector}
            defaultMode={themeConfig.defaultMode}
          />

          <JotaiProviders>
            <SettingsProvider cookieSettings={appConfig.cookieSettings} defaultSettings={defaultSettings}>
              <AppRouterCacheProvider options={{ key: 'css' }}>
                <ThemeProvider modeStorageKey={themeConfig.modeStorageKey} defaultMode={themeConfig.defaultMode}>
                  <MotionLazy>
                    <LidoSDKProvider>
                      <ProgressBar />
                      <GlobalConfigInit />
                      <Snackbar />
                      {children}
                    </LidoSDKProvider>
                  </MotionLazy>
                </ThemeProvider>
              </AppRouterCacheProvider>
            </SettingsProvider>
          </JotaiProviders>
        </ContextProvider>
      </body>
    </html>
  );
}
