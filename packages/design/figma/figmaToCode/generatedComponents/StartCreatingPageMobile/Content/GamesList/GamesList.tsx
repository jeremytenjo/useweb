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
        width: '358px',
        height: '137.21px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '15.307692527770996px',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
