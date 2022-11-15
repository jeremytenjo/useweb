import React from 'react'
import Box from '@useweb/ui/Box'

export default function KeyboardArrowRight() {
  return (
    <Wrapper>
      <VectorIcon />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='KeyboardArrowRight'
      sx={{
        display: 'grid',
        width: '24.81px',
        height: '24.81px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
