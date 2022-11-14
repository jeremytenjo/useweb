import React from 'react'
import Box from '@useweb/ui/Box'

export default function Group2() {
  return (
    <Wrapper>
      <Ellipse3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Group2'
      sx={{
        display: 'grid',
        width: '32px',
        height: '32px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Ellipse3 = () => {
  return (
    <Box
      data-id='Ellipse3'
      sx={{
        width: '32px',
        height: '32px',
        borderColor: 'rgba(255, 255, 255, 1)',
        borderWidth: '2px',
      }}
    >
      Ellipse3
    </Box>
  )
}
