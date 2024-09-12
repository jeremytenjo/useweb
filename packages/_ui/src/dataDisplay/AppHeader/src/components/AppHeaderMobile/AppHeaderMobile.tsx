import React from 'react'
import Box from '@useweb/ui/Box'
import type { DrawerProps } from '@useweb/ui/Drawer'
import Drawer from '@useweb/ui/Drawer'
import create from 'zustand'

type AppHeaderMobileMenuStoreProps = {
  openDrawer: boolean
  setOpenDrawer: (openDrawer: { value: boolean }) => any
}

export const useAppHeaderMobileMenuStore = create<AppHeaderMobileMenuStoreProps>(
  (set) => ({
    openDrawer: false,
    setOpenDrawer: ({ value }) => set(() => ({ openDrawer: value })),
  }),
)

export type AppHeaderMobileProps = {
  barContent: React.ReactNode
  drawerContent: React.ReactNode
  drawerProps?: Partial<DrawerProps>
}

export default function AppHeaderMobile(props: AppHeaderMobileProps) {
  const appHeaderMobileStore = useAppHeaderMobileMenuStore()

  return (
    <Box
      data-id='AppHeaderMobile'
      sx={{
        position: ['fixed', , 'relative'],
        p: '0',
        top: 0,
        left: 0,
        right: 0,
        display: {
          xs: 'grid',
          lg: 'none',
        },
        height: '64px',
      }}
    >
      <Box
        data-id='AppHeaderMobileInner'
        sx={{
          display: 'grid',
          gridAutoFlow: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          gridTemplateColumns: 'fit-content(100%) fit-content(100%)',
          gap: '12px',
          justifyItems: 'center',
          position: 'relative',
        }}
      >
        {props.barContent}
      </Box>

      <Drawer
        data-id='AppHeaderMobileDrawer'
        anchor='left'
        open={appHeaderMobileStore.openDrawer}
        onClose={() => appHeaderMobileStore.setOpenDrawer({ value: false })}
        sx={{
          '& .MuiPaper-root': {
            width: 'fit-content',
          },
        }}
        {...props.drawerProps}
      >
        {props.drawerContent}
      </Drawer>
    </Box>
  )
}
