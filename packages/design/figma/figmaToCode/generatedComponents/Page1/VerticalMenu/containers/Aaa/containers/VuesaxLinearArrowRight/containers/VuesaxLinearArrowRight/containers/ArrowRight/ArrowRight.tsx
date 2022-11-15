import React from 'react'
import Box from '@useweb/ui/Box'

export default function ArrowRight() {
  return (
    <Wrapper>
      <VectorIcon />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ArrowRight'
      sx={{
        display: 'grid',
        width: '3.55px',
        height: '7.92px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
