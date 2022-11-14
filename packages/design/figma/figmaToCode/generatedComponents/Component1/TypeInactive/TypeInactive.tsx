import React from 'react'
import Box from '@useweb/ui/Box'

import Frame194 from './Frame194/Frame194'
import Frame222 from './Frame222/Frame222'

export default function TypeInactive() {
  return (
    <Wrapper>
      <Frame194 />
      <Frame222 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TypeInactive'
      sx={{ color: 'rgba(255, 255, 255, 1)', backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}
