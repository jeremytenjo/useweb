import type React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import create from 'zustand'

import type { AppHeaderDesktopProps } from './components/AppHeaderDesktop/AppHeaderDesktop'
import AppHeaderDesktop from './components/AppHeaderDesktop/AppHeaderDesktop'
import type { AppHeaderMobileProps } from './components/AppHeaderMobile/AppHeaderMobile'
import AppHeaderMobile from './components/AppHeaderMobile/AppHeaderMobile'

type UseAppHeaderStoreProps = {
  openDrawer: boolean
  setOpenDrawer: (openDrawer: { value: boolean }) => any
}

export const useAppHeaderStore = create<UseAppHeaderStoreProps>((set) => {
  return {
    openDrawer: false,
    setOpenDrawer: ({ value }) => {
      return set(() => {
        return { openDrawer: value }
      })
    },
  }
})

export type AppHeaderProps = {
  mobileHeaderProps: AppHeaderMobileProps
  desktopHeaderProps: AppHeaderDesktopProps
  topContent?: React.ReactNode
  bottomContent?: React.ReactNode
  sx?: BoxProps['sx']
  className?: string
}

/**
 * @example
 * <AppHeader />
 */
export default function AppHeader(props: AppHeaderProps) {
  return (
    <Box
      data-id='AppHeader'
      component={'header'}
      className={props.className}
      sx={{
        ...((props.sx as any) || {}),
      }}
    >
      {props.topContent || null}
      <AppHeaderMobile {...props.mobileHeaderProps} />
      <AppHeaderDesktop {...props.desktopHeaderProps} />
      {props.bottomContent || null}
    </Box>
  )
}
