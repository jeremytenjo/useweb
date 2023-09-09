const colors: any = {
  primary: {
    main: '#00B4CD',
    light: '#69edff',
  },
  gradient: {
    primary: 'linear-gradient(83.6deg, #5D59FF 8.71%, #9076FF 98.37%)',
  },
  gray: {
    main: '#454545',
    light: '#F9F9F9',
    dark: '#5E5E5E',
    '25': '#FCFCFD',
    '50': '#F9FAFB',
    '200': '#EAECF0',
    '300': '#D1D5DB',
    '400': '#f1f1f1',
    '500': '#667085',
    '600': '#475467',
    '700': '#344054',
    '800': '#1D2939',
  },
  black: {
    main: '#1C1929',
  },
  neutral: {
    '100': '#FFFFFF',
    '200': '#B6C1D1',
    '300': '#1A2632',
    '400': '#15202B',
    '500': '#121B24',
    '600': '#10161E',
  },
  semantic: {
    success: {
      100: '#02550a',
    },
    error: {
      100: '#d93025',
      200: '#ff9494',
    },
  },
}

colors.themeColor = colors.black.main
colors.backgroundColor = colors.neutral[100]

export default colors
