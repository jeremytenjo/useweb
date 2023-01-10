import React from 'react'
import MuiPopover, { type PopoverProps as MuiPopoverProps } from '@mui/material/Popover'

export type PopoverProps = MuiPopoverProps

/**
 * [Playground](https://mui.com/material-ui/react-popover/#anchor-playground)
 *
 * [API](https://mui.com/material-ui/api/Popover/)
 *
 * [Demo](https://mui.com/material-ui/react-Popover/)
 *
 * @example
 * <Popover open={openPopover} onClose={closePopover}>Hello</Popover>
 */
export default function Popover(props: PopoverProps) {
  return <MuiPopover {...props} />
}
