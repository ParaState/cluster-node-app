import type { Theme, Direction, CommonColors, ThemeProviderProps } from '@mui/material/styles';
import type { ThemeCssVariables } from './types';
import type { PaletteColorKey, PaletteColorNoChannels } from './core/palette';

// ----------------------------------------------------------------------

export type ThemeConfig = {
  direction: Direction;
  classesPrefix: string;
  cssVariables: ThemeCssVariables;
  defaultMode: ThemeProviderProps<Theme>['defaultMode'];
  modeStorageKey: ThemeProviderProps<Theme>['modeStorageKey'];
  fontFamily: Record<'primary' | 'secondary', string>;
  palette: Record<PaletteColorKey, PaletteColorNoChannels> & {
    common: Pick<CommonColors, 'black' | 'white'>;
    grey: {
      [K in 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 as `${K}`]: string;
    };
  };
};

// export const primaryDark = {
//   lighter: '#DAF1FE',
//   light: '#91CBFA',
//   main: '#4995EF',
//   dark: '#2456AC',
//   darker: '#0E2972',
//   contrastText: '#FFFFFF',
// };

export const themeConfig: ThemeConfig = {
  /** **************************************
   * Base
   *************************************** */
  defaultMode: 'light',
  modeStorageKey: 'theme-mode',
  direction: 'ltr',
  classesPrefix: 'minimal',
  /** **************************************
   * Css variables
   *************************************** */
  cssVariables: {
    cssVarPrefix: '',
    colorSchemeSelector: 'data-color-scheme',
  },
  /** **************************************
   * Typography
   *************************************** */
  fontFamily: {
    // primary: 'Public Sans Variable',
    primary: 'Sora',
    secondary: 'Barlow',
  },
  /** **************************************
   * Palette
   *************************************** */
  palette: {
    primary: {
      lighter: '#FDB92B',
      light: '#FDB92B',
      main: '#F05F24',
      dark: '#EF8622',
      darker: '#EF8622',
      contrastText: '#FFFFFF',
    },
    secondary: {
      lighter: '#FDB92B',
      light: '#FDB92B',
      main: '#F05F24',
      dark: '#EF8622',
      darker: '#EF8622',
      contrastText: '#FFFFFF',
    },
    info: {
      lighter: '#DFF8FF',
      light: '#A1E0FF',
      main: '#63BBFF',
      dark: '#316EB7',
      darker: '#13367A',
      contrastText: '#FFFFFF',
    },
    success: {
      lighter: '#E9FBD3',
      light: '#A9E87B',
      main: '#4FB527',
      dark: '#238213',
      darker: '#085607',
      contrastText: '#ffffff',
    },
    warning: {
      lighter: '#FFFBD2',
      light: '#FFF279',
      main: '#FFE521',
      dark: '#B79F10',
      darker: '#7A6706',
      contrastText: '#212B36',
    },
    error: {
      lighter: '#FFE9D8',
      light: '#FFAA8A',
      main: '#FF533D',
      dark: '#B71E25',
      darker: '#7A0B22',
      contrastText: '#FFFFFF',
    },
    grey: {
      50: '#FCFDFD',
      // 100: '#F9FAFB',
      100: '#F9FAFB',
      // 100: '#F9FAFB',
      200: '#F4F6F8',
      300: '#DFE3E8',
      400: '#C4CDD5',
      500: '#919EAB',
      600: '#637381',
      700: '#454F5B',
      800: '#1C252E',
      900: '#141A21',
    },
    common: {
      // black: '#000000',
      black: '#131313',
      white: '#FFFFFF',
    },
  },
};
