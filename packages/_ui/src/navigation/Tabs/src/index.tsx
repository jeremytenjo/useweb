import React from 'react'
import MuiTabs, { type TabsProps as MuiTabsProps } from '@mui/material/Tabs'

// TODO copy
// https://buildui.com/recipes/animated-tabs

export type TabsProps = MuiTabsProps

/**
 * [API](https://mui.com/material-ui/api/Tabs/)
 *
 * [Demo](https://mui.com/material-ui/react-Tabs/)
 *
 * @example
 * <Tabs open={open} onClose={closeTabs}>Hello</Tabs>
 */
export default function Tabs(props: TabsProps) {
  return <MuiTabs {...props} />
}
