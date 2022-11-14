import React from 'react'
import Box from '@useweb/ui/Box'

export default function Empty() {
  return (
    <Wrapper>
      <Rectangle7 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Empty'
      sx={{
        display: 'grid',
        width: '49.32px',
        height: '16px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle7 = () => {
  return (
    <Box
      data-id='Rectangle7'
      sx={{
        width: '49.32px',
        height: '16px',
        color: 'rgba(217, 217, 217, 1)',
        backgroundColor: 'rgba(217, 217, 217, 1)',
      }}
    >
      Rectangle7
    </Box>
  )
}
