import React from 'react'
import Box from '@useweb/ui/Box'

import Inner from './containers/Inner/Inner'

export type PublicHeaderDesktopLoggedinProps = any

export default function PublicHeaderDesktopLoggedin() {
  return (
    <Wrapper>
      <Inner />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PublicHeaderDesktopLoggedin'
      sx={{ display: 'grid', backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}
