import React from 'react'
import MuiDivider, { type DividerProps as MuiDividerProps } from '@mui/material/Divider'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type DividerProps = MuiDividerProps

/**
 * [API](https://mui.com/material-ui/api/divider/)
 *
 * [Demo](https://mui.com/material-ui/react-divider/)
 *
 * @example
 * <Divider />
 */
export default function Divider(defaultProps: DividerProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<DividerProps>({
    defaultProps,
    componentName: 'Divider',
  })

  return (
    <MuiDivider
      {...props}
      sx={{
        borderColor: 'gray.200',
        ...(themeStyleOverrides ?? {}),
        ...(props.sx || {}),
      }}
    />
  )
}
