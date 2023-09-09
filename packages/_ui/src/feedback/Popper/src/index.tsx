import React from 'react'
import MuiPopper, { type PopperProps as MuiPopperProps } from '@mui/material/Popper'

export type PopperProps = MuiPopperProps

/**
 * [API](https://mui.com/material-ui/api/Popper/)
 *
 * [Demo](https://mui.com/material-ui/react-Popper/)
 *
 * @example
 * <Popper open={open} onClose={closePopper}>Hello</Popper>
 */
export default function Popper(props: PopperProps) {
  return <MuiPopper {...props} />
}
