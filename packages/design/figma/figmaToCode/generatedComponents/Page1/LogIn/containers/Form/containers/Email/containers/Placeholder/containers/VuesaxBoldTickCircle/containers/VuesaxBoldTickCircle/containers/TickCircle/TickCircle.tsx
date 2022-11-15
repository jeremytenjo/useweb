import React from 'react'
import Box from '@useweb/ui/Box'

export default function TickCircle() {
  return (
    <Wrapper>
      <CheckIcon />
      <VectorIcon />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TickCircle'
      sx={{
        display: 'grid',
        width: '16px',
        height: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
