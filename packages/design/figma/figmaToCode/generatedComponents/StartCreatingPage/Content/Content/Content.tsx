import React from 'react'
import Box from '@useweb/ui/Box'

import GamesList from './GamesList/GamesList'
import VideoWrapper from './VideoWrapper/VideoWrapper'
import UpgradeWRapper from './UpgradeWRapper/UpgradeWRapper'

export default function Content() {
  return (
    <Wrapper>
      <GamesList />
      <VideoWrapper />
      <UpgradeWRapper />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '1343px',
        height: '2282.14px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '60px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
