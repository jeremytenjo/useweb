import React from 'react'
import Box from '@useweb/ui/Box'

import Circle from './Circle/Circle'

export default function Frame1() {
  return (
    <Wrapper>
      <Circle />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame1'
      sx={{
        display: 'grid',
        width: '32px',
        height: '32px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
