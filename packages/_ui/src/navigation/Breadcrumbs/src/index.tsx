import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type BreadcrumbsProps = {
  sx?: BoxProps['sx']
}

/**
 * @example
 * <Breadcrumbs />
 */
export default function Breadcrumbs(defaultProps: BreadcrumbsProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<BreadcrumbsProps>({
    defaultProps,
    componentName: 'Breadcrumbs',
  })

  return (
    <Box
      data-id='Breadcrumbs'
      sx={{
        ...themeStyleOverrides,
        ...((props.sx as any) || {}),
      }}
    >
      Breadcrumbs
    </Box>
  )
}
