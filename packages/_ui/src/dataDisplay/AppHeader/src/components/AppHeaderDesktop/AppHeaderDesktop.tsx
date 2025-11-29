import type React from 'react'
import Box from '@useweb/ui/Box'

export type AppHeaderDesktopProps = {
  content: React.ReactNode
}

export default function AppHeaderDesktop(props: AppHeaderDesktopProps) {
  return (
    <Box
      data-id='AppHeaderDesktop'
      sx={{
        display: {
          xs: 'none',
          lg: 'grid',
        },
        p: '0 20px 0 20px',
        width: '100%',
        position: 'relative',
      }}
    >
      {props.content}
    </Box>
  )
}
