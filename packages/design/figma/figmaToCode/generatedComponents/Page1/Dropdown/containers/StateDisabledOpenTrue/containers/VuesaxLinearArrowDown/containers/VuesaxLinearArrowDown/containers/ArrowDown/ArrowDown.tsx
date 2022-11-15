import React from 'react'
import Box from '@useweb/ui/Box'

export default function ArrowDown() {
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
      data-id='ArrowDown'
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
