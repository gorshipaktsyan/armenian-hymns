import { PaletteMode } from '@mui/material';
import { createTheme, Theme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    /** App chrome: AppBar, floating search button, search button. */
    accent: { main: string; contrastText: string };
    /** Hover highlight for list rows, index letters and outlined buttons. */
    rowHover: string;
  }
  interface PaletteOptions {
    accent?: { main: string; contrastText: string };
    rowHover?: string;
  }
}

const lightPalette = {
  mode: 'light' as const,
  background: { default: '#fdfde8', paper: '#ffffff' },
  accent: { main: '#000000', contrastText: '#ffffff' },
  rowHover: '#f0f0dc'
};

// Dark values follow the arm-bible app so both apps look alike in dark mode.
const darkPalette = {
  mode: 'dark' as const,
  background: { default: '#202124', paper: '#2c2c2c' },
  text: { primary: '#e8eaed', secondary: '#9aa0a6' },
  accent: { main: '#3c4043', contrastText: '#ffffff' },
  rowHover: '#333333'
};

export function getTheme(mode: PaletteMode): Theme {
  return createTheme({ palette: mode === 'dark' ? darkPalette : lightPalette });
}
