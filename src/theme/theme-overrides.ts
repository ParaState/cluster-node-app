'use client';

import type { ThemeOptions } from './types';

import { createPaletteChannel } from 'minimal-shared/utils';

// ----------------------------------------------------------------------

export const themeOverrides: ThemeOptions = {
  colorSchemes: {
    light: {
      palette: {
        primary: createPaletteChannel({
          lighter: '#FDB92B',
          light: '#FDB92B',
          main: '#F05F24',
          dark: '#EF8622',
          darker: '#EF8622',
          contrastText: '#FFFFFF',
        }),
      },
    },
    dark: {
      palette: {
        primary: createPaletteChannel({
          lighter: '#F05F24',
          light: '#F05F24',
          main: '#F05F24',
          dark: '#F05F24',
          darker: '#F05F24',
          contrastText: '#FFFFFF',
        }),
      },
    },
  },
};
