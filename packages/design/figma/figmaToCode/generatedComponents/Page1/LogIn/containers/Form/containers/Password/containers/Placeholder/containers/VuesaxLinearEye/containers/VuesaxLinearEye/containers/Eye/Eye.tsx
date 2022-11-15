import React from 'react'
import Box from '@useweb/ui/Box'

export default function Eye() {
  return (
    <Wrapper>
      <EyeIcon />
      <VectorIcon />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Eye'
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
