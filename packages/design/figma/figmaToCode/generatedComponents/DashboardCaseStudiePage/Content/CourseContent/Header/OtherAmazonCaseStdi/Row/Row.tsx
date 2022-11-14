import React from 'react'
import Box from '@useweb/ui/Box'

import VideoThumb from './VideoThumb/VideoThumb'
import VideoThumb1 from './VideoThumb/VideoThumb'
import VideoThumb2 from './VideoThumb/VideoThumb'
import VideoThumb3 from './VideoThumb/VideoThumb'

export default function Row() {
  return (
    <Wrapper>
      <VideoThumb />
      <VideoThumb1 />
      <VideoThumb2 />
      <VideoThumb3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Row'
      sx={{
        display: 'grid',
        width: '1310px',
        height: '280px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
