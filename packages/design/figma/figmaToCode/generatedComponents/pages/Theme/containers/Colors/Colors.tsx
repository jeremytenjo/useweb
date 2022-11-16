import React from 'react'
import Box from '@useweb/ui/Box'

export default function Colors() {
  return (
    <Wrapper>
      <Rectangle708 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Colors'
      sx={{
        display: 'grid',
        width: '291px',
        height: '249px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle708 = () => {
  return (
    <Box
      data-id='Rectangle708'
      sx={{
        width: '291px',
        height: '249px',
        color: 'rgba(125, 23, 255, 1)',
        backgroundColor: 'rgba(125, 23, 255, 1)',
      }}
    >
      Rectangle708
    </Box>
  )
}
