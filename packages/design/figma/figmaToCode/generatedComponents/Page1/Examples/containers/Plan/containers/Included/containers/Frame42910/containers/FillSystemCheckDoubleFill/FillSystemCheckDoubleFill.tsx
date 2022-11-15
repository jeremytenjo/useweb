import React from 'react'
import Box from '@useweb/ui/Box'

export default function FillSystemCheckDoubleFill() {
  return (
    <Wrapper>
      <CheckwhiteIcon />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='FillSystemCheckDoubleFill'
      sx={{
        display: 'grid',
        width: '20.79px',
        height: '20.79px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
