import React from 'react'
import MuiTooltip, { type TooltipProps as MuiTooltipProps } from '@mui/material/Tooltip'

export type TooltipProps = MuiTooltipProps

/**
 * [API](https://mui.com/material-ui/api/Tooltip/)
 *
 * [Demo](https://mui.com/material-ui/react-Tooltip/)
 *
 * @example
 * <Tooltip open={open} onClose={closeTooltip}>Hello</Tooltip>
 */
export default function Tooltip(props: TooltipProps) {
  return <MuiTooltip {...props} />
}
