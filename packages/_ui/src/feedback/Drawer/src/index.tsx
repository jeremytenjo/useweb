import React from 'react'
import MuiDrawer, { type DrawerProps as MuiDrawerProps } from '@mui/material/Drawer'

export type DrawerProps = MuiDrawerProps

/**
 * [API](https://mui.com/material-ui/api/Drawer/)
 *
 * [Demo](https://mui.com/material-ui/react-Drawer/)
 *
 * @example
 * <Drawer open={open} onClose={closeDrawer}>Hello</Drawer>
 */
export default function Drawer(props: DrawerProps) {
  return <MuiDrawer {...props} />
}
