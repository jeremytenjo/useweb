import React from 'react'
import Box from '@useweb/ui/Box'

import Inner from './Inner/Inner'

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
      sx={{ backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}
