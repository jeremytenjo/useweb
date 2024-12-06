import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type LinkTabsProps = {
  sx?: BoxProps['sx']
}

/**
 * @example
 * <LinkTabs />
 */
export default function LinkTabs(defaultProps: LinkTabsProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<LinkTabsProps>({
    defaultProps,
    componentName: 'LinkTabs',
  })

  return (
    <Box
      data-id='LinkTabs'
      sx={{
        ...themeStyleOverrides,
        ...((props.sx as any) || {}),
      }}
    >
      LinkTabs
    </Box>
  )
}
