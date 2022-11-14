import React from 'react'
import Box from '@useweb/ui/Box'

import GameDetails from './GameDetails/GameDetails'
import VideoWrapper from './VideoWrapper/VideoWrapper'

export default function Content() {
  return (
    <Wrapper>
      <GameDetails />
      <VideoWrapper />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '100%',
        height: '996.39px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '10px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}
