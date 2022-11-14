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
        color: 'rgba(0, 60, 115, 1)',
        borderRadius: '100px',
        backgroundColor: 'rgba(0, 60, 115, 1)',
      }}
    >
      {children}
    </Box>
  )
}
