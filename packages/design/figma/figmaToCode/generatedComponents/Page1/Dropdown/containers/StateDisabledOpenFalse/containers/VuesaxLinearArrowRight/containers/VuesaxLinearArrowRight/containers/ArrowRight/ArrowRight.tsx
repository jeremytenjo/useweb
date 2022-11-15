import React from 'react'
import Box from '@useweb/ui/Box'

export default function ArrowRight() {
  return (
    <Wrapper>
      <VectorIcon />
      <VectorIcon1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ArrowRight'
      sx={{
        display: 'grid',
        width: '12px',
        height: '12px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
