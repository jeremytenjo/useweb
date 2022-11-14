import React from 'react'
import Box from '@useweb/ui/Box'

export default function Caret() {
  return (
    <Wrapper>
      <Frame239207 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Caret'
      sx={{
        display: 'grid',
        width: '4px',
        height: '43px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
