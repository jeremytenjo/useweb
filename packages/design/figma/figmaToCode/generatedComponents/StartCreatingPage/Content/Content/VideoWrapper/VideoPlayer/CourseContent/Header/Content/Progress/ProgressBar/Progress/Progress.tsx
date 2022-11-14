import React from 'react'
import Box from '@useweb/ui/Box'

export default function Progress() {
  return (
    <Wrapper>
      <Start />
      <End />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Progress'
      sx={{
        display: 'grid',
        width: '44px',
        height: '10px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        gridAutoFlow: 'column',
      }}
    >
      {children}
    </Box>
  )
}

const Start = () => {
  return (
    <Box data-id='Start' sx={{ width: '100%', height: '10px', borderRadius: '275px' }}>
      Start
    </Box>
  )
}
const End = () => {
  return (
    <Box data-id='End' sx={{ width: '100%', height: '10px', borderRadius: '275px' }}>
      End
    </Box>
  )
}
