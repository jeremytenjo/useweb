import React from 'react'
import { ThemeProvider, createTheme } from '@useweb/ui-theme'

import colors from './tokens/colors'
import { variants as typography } from './tokens/typography/typography'

const ButtonDefaults = {
  defaultProps: {
    variant: 'contained',
    name: 'default name',
  },
  styleOverrides: {
    root: {
      borderRadius: '6px',
      fontWeight: 'bold',
      width: '100%',
      textTransform: 'none' as const,
      fontFamily: 'PoppinsRegular',
      color: '#008837',
      backgroundColor: '#D2FFE4',
      boxShadow: 'none',
      '&:hover': {
        backgroundColor: '#D2FFE4',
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
      fontFamily: 'PoppinsRegular',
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
  },
})

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    light: true
    severe: true
    black: true
  }
}

export default function UsewebTheme({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}
