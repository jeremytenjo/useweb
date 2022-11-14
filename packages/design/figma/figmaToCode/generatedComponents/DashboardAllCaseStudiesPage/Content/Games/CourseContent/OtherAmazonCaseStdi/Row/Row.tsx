import React from 'react'
import Box from '@useweb/ui/Box'

import VideoThumb from './VideoThumb/VideoThumb'
import VideoThumb1 from './VideoThumb/VideoThumb'
import VideoThumb2 from './VideoThumb/VideoThumb'
import VideoThumb3 from './VideoThumb/VideoThumb'
import VideoThumb4 from './VideoThumb/VideoThumb'
import VideoThumb5 from './VideoThumb/VideoThumb'
import VideoThumb6 from './VideoThumb/VideoThumb'
import VideoThumb7 from './VideoThumb/VideoThumb'
import VideoThumb8 from './VideoThumb/VideoThumb'

export default function Row() {
  return (
    <Wrapper>
      <VideoThumb />
      <VideoThumb1 />
      <VideoThumb2 />
      <VideoThumb3 />
      <VideoThumb4 />
      <VideoThumb5 />
      <VideoThumb6 />
      <VideoThumb7 />
      <VideoThumb8 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Row'
      sx={{
        display: 'grid',
        width: '3040px',
        height: '280px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
