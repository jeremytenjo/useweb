import React from 'react'
import Box from '@useweb/ui/Box'

import BrickBackground from './BrickBackground/BrickBackground'

export default function BrickBackgroundWithColor() {
  return (
    <Wrapper>
      <BrickBackground />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box data-id='BrickBackgroundWithColor' sx={{ backgroundColor: 'rgba(0, 0, 0, 0)' }}>
      {children}
    </Box>
  )
}
