import React from 'react'
import Box from '@useweb/ui/Box'

import VideoThumb from './VideoThumb/VideoThumb'

export default function Row() {
  return (
    <Wrapper>
      <VideoThumb />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Row'
      sx={{
        display: 'grid',
        width: '100%',
        height: '280px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '12.140393257141113px',
      }}
    >
      {children}
    </Box>
  )
}
