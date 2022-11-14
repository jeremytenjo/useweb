import React from 'react'
import Box from '@useweb/ui/Box'

import Progress from './Progress/Progress'

export default function ProgressBar() {
  return (
    <Wrapper>
      <Progress />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ProgressBar'
      sx={{
        display: 'grid',
        width: '272px',
        height: '10px',
        color: 'rgba(0, 60, 115, 1)',
        backgroundColor: 'rgba(0, 60, 115, 1)',
        borderRadius: '100px',
      }}
    >
      {children}
    </Box>
  )
}
