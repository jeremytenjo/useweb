import React from 'react'
import Box from '@useweb/ui/Box'

import VideoThumb from './VideoThumb/VideoThumb'
import VideoThumb1 from './VideoThumb/VideoThumb'
import VideoThumb2 from './VideoThumb/VideoThumb'
import VideoThumb3 from './VideoThumb/VideoThumb'

export default function CaseStudiesList() {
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
      data-id='CaseStudiesList'
      sx={{
        display: 'grid',
        width: '100%',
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
