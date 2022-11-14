import React from 'react'
import Box from '@useweb/ui/Box'

import VideoThumb from './VideoThumb/VideoThumb'
import VideoThumb1 from './VideoThumb/VideoThumb'

export default function Row() {
  return (
    <Wrapper>
      <VideoThumb />
      <VideoThumb1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Row'
      sx={{
        display: 'grid',
        width: '621.18px',
        height: '263.53px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '18.823528289794922px',
      }}
    >
      {children}
    </Box>
  )
}
