'use client';

import type { SimpleCompactContentProps } from './content';
import type { MainSectionProps, LayoutSectionProps, HeaderSectionProps } from '../core';

import { merge } from 'es-toolkit';
import { paths } from '@/routes/paths';
import { TempNav } from '@/components';
import { Logo } from '@/components/logo';
import { navConfig, navConfig2 } from '@/config';
import { RouterLink } from '@/routes/components';
import { useBoolean } from 'minimal-shared/hooks';
import { ThemeModeButton } from '@/components/button';
import { SettingsButton } from '@/layouts/components/settings-button';
import { NavMobile } from '@/layouts/main-layout/nav/mobile/nav-mobile';
import { MobileMenuButton } from '@/components/button/mobile-menu-button';
import { NavDesktop } from '@/layouts/main-layout/nav/desktop/nav-desktop';
import { ConnectWalletButton } from '@/components/button/connect-wallet-button';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { useTheme, useColorScheme, type Breakpoint } from '@mui/material/styles';

import { SimpleCompactContent } from './content';
import { MainSection, LayoutSection, HeaderSection } from '../core';

// ----------------------------------------------------------------------

type LayoutBaseProps = Pick<LayoutSectionProps, 'sx' | 'children' | 'cssVars'>;

export type MainLayoutProps = LayoutBaseProps & {
  layoutQuery?: Breakpoint;
  slotProps?: {
    header?: HeaderSectionProps;
    main?: MainSectionProps;
    content?: SimpleCompactContentProps & { compact?: boolean };
  };
};

export function MainLayout({ sx, cssVars, children, slotProps, layoutQuery = 'md' }: MainLayoutProps) {
  const theme = useTheme();
  const { colorScheme } = useColorScheme();
  const { value: open, onFalse: onClose, onTrue: onOpen } = useBoolean();

  const renderHeader = () => {
    const headerSlotProps: HeaderSectionProps['slotProps'] = { container: { maxWidth: false } };

    const headerSlots: HeaderSectionProps['slots'] = {
      topArea: (
        <Alert severity="info" sx={{ display: 'none', borderRadius: 0 }}>
          This is an info Alert.
        </Alert>
      ),
      leftArea: <Logo />,
      centerArea: null,
      rightArea: (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 1, sm: 1.5 },
          }}
        >
          {/** @slot Help link */}
          {false && (
            <Link href={paths.faqs} component={RouterLink} color="inherit" sx={{ typography: 'subtitle2' }}>
              Need help?
            </Link>
          )}

          {/** @slot Settings button */}
          {false && <SettingsButton />}

          {/* temporary nav component - Desktop */}

          <TempNav
            items={navConfig2}
            variant="desktop"
            sx={{
              display: 'none',
              [theme.breakpoints.up(layoutQuery)]: { mr: 2.5, display: 'flex' },
            }}
          />

          <NavDesktop
            data={navConfig}
            sx={{
              display: 'none',
              [theme.breakpoints.up(layoutQuery)]: { mr: 2.5, display: 'flex' },
            }}
          />

          <Stack alignItems="center" gap={1} direction={{ xs: 'row' }}>
            <ThemeModeButton />

            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <ConnectWalletButton />
            </Box>

            <MobileMenuButton onOpen={onOpen} />
          </Stack>

          <NavMobile
            data={navConfig}
            open={open}
            onClose={onClose}
            slots={{
              topArea: (
                <Box sx={{ p: 2.5, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <TempNav items={navConfig2} variant="mobile" />
                </Box>
              ),
            }}
          />
        </Box>
      ),
    };

    return (
      <HeaderSection
        // disableOffset
        disableElevation
        layoutQuery={layoutQuery}
        {...slotProps?.header}
        slots={{ ...headerSlots, ...slotProps?.header?.slots }}
        slotProps={merge(headerSlotProps, slotProps?.header?.slotProps ?? {})}
        sx={merge(slotProps?.header?.sx ?? {}, {
          // TODO
          // ...(colorScheme === 'dark'
          //   ? {
          //       backgroundColor: 'transparent',
          //     }
          //   : theme.mixins.bgBlur({
          //       color: alpha(theme.palette.background.default, 0.8),
          //     })),
          // ...{},
          // ...theme.mixins.bgBlur({
          //   color: alpha(theme.palette.background.default, 0.8),
          // }),
        })}
      />
    );
  };

  const renderFooter = () => null;

  const renderMain = () => {
    const { compact, ...restContentProps } = slotProps?.content ?? {};

    return (
      <MainSection {...slotProps?.main}>
        {compact ? (
          <SimpleCompactContent layoutQuery={layoutQuery} {...restContentProps}>
            {children}
          </SimpleCompactContent>
        ) : (
          children
        )}
      </MainSection>
    );
  };

  return (
    <LayoutSection
      /** **************************************
       * @Header
       *************************************** */
      headerSection={renderHeader()}
      /** **************************************
       * @Footer
       *************************************** */
      footerSection={renderFooter()}
      /** **************************************
       * @Styles
       *************************************** */
      cssVars={{ '--layout-simple-content-compact-width': '448px', ...cssVars }}
      sx={sx}
    >
      {renderMain()}
    </LayoutSection>
  );
}
