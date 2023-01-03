// List of component that export @mui/material/* internally
const muiComponents = [
  'CssBaseline',
  'Accordion', 
  'Avatar', 
  'Box', 
  'Carousel', 
  'Divider', 
  'Image', 
  'List', 
  'Rating', 
  'Text', 
  'Alert', 
  'Dialog', 
  'Modal', 
  'Snackbar', 
  'Button', 
  'DatePicker', 
  'Select', 
  'Textarea', 
  'TextField', 
  'TextFieldPaste', 
  'Form', 
  'IconButton', 
  'InputFile', 
  'PasteButton', 
  'Link', 
  'LinearProgress', 
  'GoogleAdUnit', 
  'DesignSystemPalette', 
  'DesignSystemTypography', 
] as const

export { muiComponents }

// https://steveholgado.com/typescript-types-from-arrays/
export type ComponentNamesEnum = typeof muiComponents[number]