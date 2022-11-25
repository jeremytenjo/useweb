import React from 'react'
import Box from '@useweb/ui/Box'

export default function N() {
  return <Wrapper>n</Wrapper>
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='N'
      sx={{
        display: 'grid',
        width: '24px',
        height: '40px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
