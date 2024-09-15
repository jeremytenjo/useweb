import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type CountdownProps = {
  sx?: BoxProps['sx']
}

/**
 * @example
 * <Countdown />
 */
export default function Countdown(defaultProps: CountdownProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<CountdownProps>({
    defaultProps,
    componentName: 'Countdown',
  })

  return (
    <Box
      data-id='Countdown'
      sx={{
        ...themeStyleOverrides,
        ...((props.sx as any) || {}),
      }}
    >
      Countdown
    </Box>
  )
}
