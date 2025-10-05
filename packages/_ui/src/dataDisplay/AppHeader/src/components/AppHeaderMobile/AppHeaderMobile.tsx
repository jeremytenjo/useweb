import React from 'react'
import Box from '@useweb/ui/Box'
import type { DrawerProps } from '@useweb/ui/Drawer'
import Drawer from '@useweb/ui/Drawer'

import { useAppHeaderStore } from '../..'

export type AppHeaderMobileProps = {
  content: React.ReactNode
  drawerContent: React.ReactNode
  drawerProps?: Partial<DrawerProps>
}

export default function AppHeaderMobile(props: AppHeaderMobileProps) {
  const appHeaderStore = useAppHeaderStore()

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
        zIndex: 3,
      }}
    >
      {props.content}

      <Drawer
        data-id='AppHeaderMobileDrawer'
        anchor='left'
        open={appHeaderStore.openDrawer}
        onClose={() => {
          return appHeaderStore.setOpenDrawer({ value: false })
        }}
        {...props.drawerProps}
        sx={{
          ...((props.drawerProps?.sx as any) || {}),

          '& .MuiPaper-root': {
            width: 'fit-content',
            ...props.drawerProps?.sx?.['& .MuiPaper-root'],
          },

          '& > div.MuiBackdrop-root': {
            border: 'none !important',
          },
        }}
      >
        {props.drawerContent}
      </Drawer>
    </Box>
  )
}
