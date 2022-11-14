import React from 'react'
import Box from '@useweb/ui/Box'

import VideoThumb from './VideoThumb/VideoThumb'
import VideoThumb1 from './VideoThumb/VideoThumb'
import VideoThumb2 from './VideoThumb/VideoThumb'

export default function GamesList() {
  return (
    <Wrapper>
      <VideoThumb />
      <VideoThumb1 />
      <VideoThumb2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GamesList'
      sx={{
        display: 'grid',
        width: '341px',
        height: '280px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '13.257143020629883px',
      }}
    >
      {children}
    </Box>
  )
}
