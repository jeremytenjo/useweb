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
        width: '319.66px',
        height: '187px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '11.099574089050293px',
      }}
    >
      {children}
    </Box>
  )
}
