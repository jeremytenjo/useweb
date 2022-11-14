import React from 'react'
import Box from '@useweb/ui/Box'

import VideoPlayer from './VideoPlayer/VideoPlayer'
import Info from './Info/Info'

export default function VideoWrapper() {
  return (
    <Wrapper>
      <VideoPlayer />
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VideoWrapper'
      sx={{
        display: 'grid',
        width: '1343px',
        height: '1211px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
      }}
    >
      {children}
    </Box>
  )
}
