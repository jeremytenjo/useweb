import React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type TableProps = {
  children: any
  sx?: BoxProps['sx']
  'data-id'?: string
}

export default function Table(defaultProps: TableProps) {
  // useweb ui theme
  const { props, themeStyleOverrides } = useComponentUiTheme<TableProps>({
    defaultProps,
    componentName: 'Table',
  })

  return (
    <Box
      data-id={props['data-id'] || 'Table'}
      sx={{
        border: '1px solid',
        borderColor: 'gray.300',
        borderRadius: '6px',
        display: 'grid',

        ...(themeStyleOverrides ?? {}),
        ...(props.sx ?? {}),
      }}
    >
      {props.children}
    </Box>
  )
}
