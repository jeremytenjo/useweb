import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Video from './Video/Video'

export default function VideoWrapper() {
  return (
    <Wrapper>
      <Header />
      <Video />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VideoWrapper'
      sx={{
        display: 'grid',
        width: '895px',
        height: '630px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
