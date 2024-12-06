import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type LinkTabProps = {
  sx?: BoxProps['sx']
}

/**
 * @example
 * <LinkTab />
 */
export default function LinkTab(defaultProps: LinkTabProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<LinkTabProps>({
    defaultProps,
    componentName: 'LinkTab',
  })

  return (
    <Box
      data-id='LinkTab'
      sx={{
        ...themeStyleOverrides,
        ...((props.sx as any) || {}),
      }}
    >
      LinkTab
    </Box>
  )
}
