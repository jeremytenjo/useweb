import React from 'react'
import { ThemeProvider, createTheme } from '@useweb/ui-theme'
import MuiCssBaseline from '@mui/material/CssBaseline'
// https://nextjs.org/docs/basic-features/font-optimization
import { Inter } from '@next/font/google'

export const interFont = Inter({ subsets: ['latin'] })

import colors from './tokens/colors'
import { variants as typography } from './tokens/typography/typography'

const ButtonDefaults = {
  defaultProps: {
    variant: 'contained',
    name: 'default name',
    size: 'small',
  },
  styleOverrides: {
    root: {
      borderRadius: '6px',
      fontWeight: 'bold',
      width: '100%',
      textTransform: 'none' as const,
      color: 'white',
      backgroundColor: '#1C1929',
      boxShadow: 'none',
      '&:hover': {
        backgroundColor: 'black',
        boxShadow: 'none',
      },
    },
  },
}

const TextFieldDefaults = {
  defaultProps: {
    testdefaultprops: 'true',
  },
  styleOverrides: {
    root: {
      borderRadius: '6px',
      fontWeight: 'bold',
      width: '100%',
      textTransform: 'none' as const,
      color: 'black.main',
      backgroundColor: 'white',
      '&:hover': {
        backgroundColor: 'white',
      },
    },
  },
}

const theme = createTheme({
  palette: colors,
  typography,
  components: {
    Button: ButtonDefaults,
    TextField: TextFieldDefaults,
    CssBaseline: {
      styleOverrides: `
      html {
        font-family: ${interFont.style.fontFamily};
      }
      // import Skeleton from '@useweb/ui/Skeleton'
@keyframes react-loading-skeleton {
  100% {
      transform: translateX(100%);
  }
}
.react-loading-skeleton {
  --base-color: #ebebeb;
  --highlight-color: #f5f5f5;
  --animation-duration: 1.5s;
  --animation-direction: normal;
  --pseudo-element-display: block; /* Enable animation */

  background-color: var(--base-color);

  width: 100%;
  border-radius: 0.25rem;
  display: inline-flex;
  line-height: 1;

  position: relative;
  overflow: hidden;
  z-index: 1; /* Necessary for overflow: hidden to work correctly in Safari */
}

.react-loading-skeleton::after {
  content: ' ';
  display: var(--pseudo-element-display);
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  background-repeat: no-repeat;
  background-image: linear-gradient(
      90deg,
      var(--base-color),
      var(--highlight-color),
      var(--base-color)
  );
  transform: translateX(-100%);

  animation-name: react-loading-skeleton;
  animation-direction: var(--animation-direction);
  animation-duration: var(--animation-duration);
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}
      `,
    },
  },
})

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    light: true
    severe: true
    black: true
    white: true
  }
}

export default function UsewebTheme({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <MuiCssBaseline />
      {children}
    </ThemeProvider>
  )
}
