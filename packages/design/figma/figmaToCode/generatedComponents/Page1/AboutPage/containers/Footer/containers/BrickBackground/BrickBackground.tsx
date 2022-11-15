import React from 'react'
import Box from '@useweb/ui/Box'

export default function BrickBackground() {
  return (
    <Wrapper>
      <BrickBackgroundIcon />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='BrickBackground'
      sx={{
        display: 'grid',
        width: '1619px',
        height: '837px',
        position: 'absolute',
        left: '0px',
        top: '0px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
