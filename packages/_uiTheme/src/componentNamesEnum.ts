// List of component that export @mui/material/* internally
const muiComponents = [
  'CssBaseline',
  'Button',
  'Dialog',
  'Box',
  'IconButton',
  'Alert',
  'LinearProgress',
  'Modal',
  'MenuItem',
  'Select',
  'TextField',
  'InputFile',
  'Divider',
  'Avatar',
  'Rating',
  'DatePicker',
  'Accordion',
] as const

// https://steveholgado.com/typescript-types-from-arrays/
export type ComponentNamesEnum = typeof muiComponents[number]
