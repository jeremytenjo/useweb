import type { Object as TSObject } from 'ts-toolbelt'
import type {
  ThemeOptions as MuiThemeOptions} from '@mui/material/styles';
import {
  createTheme as createMuiTheme
} from '@mui/material/styles'
import { type BoxProps } from '@mui/material/Box'

import {
  muiComponents,
  type ComponentNamesEnum as ComponentNamesEnumInit,
} from './componentNamesEnum'

export type ComponentProps<ComponentPropsTypes = any> = {
  defaultProps?: ComponentPropsTypes
  styleOverrides?:
    | {
        root?: BoxProps['sx']
      }
    | string
  variants?: any[]
}

export type CreateThemeProps = TSObject.P.Update<
  MuiThemeOptions,
  ['components'],
  ComponentsProps
>
/**
 * [API](https://mui.com/material-ui/customization/theme-components/#global-style-overrides)
 */
export default function createTheme(themeData: CreateThemeProps) {
  const components = getComponents({ themeComponents: themeData.components })
  themeData.components = components as any
  const createdTheme = createMuiTheme(themeData as any)
  return createdTheme
}

const getComponents = ({ themeComponents = {} as ComponentsProps }) => {
  // List of component that use @mui/material/* internally
  const componentsWithMuiPrefix = {}
  for (const [key, value] of Object.entries(themeComponents)) {
    const name = getComponentName({ name: key })
    componentsWithMuiPrefix[name] = value
  }
  return componentsWithMuiPrefix
}

// Component list generated from muiComponents array
export type ComponentsProps = ObjectFromList<typeof muiComponents, ComponentProps>
type ObjectFromList<T extends ReadonlyArray<string>, V = string> = {
  [K in T extends ReadonlyArray<infer U> ? U : never]?: V
}

export const getComponentName = ({ name }) => {
  const isMuiComponent = muiComponents.includes(name)
  const componentName = isMuiComponent ? `Mui${name}` : name

  return componentName
}

// List of component that export @mui/material/* internally
export type ComponentNamesEnum = ComponentNamesEnumInit
