import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Video1 from './Video/Video'

export default function Video() {
  return (
    <Wrapper>
      <Header />
      <Video1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Video'
      sx={{
        display: 'grid',
        width: '320px',
        height: '258.06px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '15px',
      }}
    >
      {children}
    </Box>
  )
}
