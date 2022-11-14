import React from 'react'
import Box from '@useweb/ui/Box'

import Video0 from './Video/Video'

export default function Video() {
  return (
    <Wrapper>
      <Video0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Video'
      sx={{
        display: 'grid',
        width: '100%',
        height: '206px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
