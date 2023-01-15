import React from 'react'
import Box from '@useweb/ui/Box'

import BrickBackground from './containers/BrickBackground/BrickBackground'
import PublicHeaderDesktopLoggedin from './containers/PublicHeaderDesktopLoggedin/PublicHeaderDesktopLoggedin'

export type PublicHeaderSmallProps = any

export default function PublicHeaderSmall() {
  return (
    <Wrapper>
      <BrickBackground />
      <PublicHeaderDesktopLoggedin />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PublicHeaderSmall'
      sx={{
        display: 'grid',
        alignContent: 'start',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'rgba(14, 35, 148, 1)',
        gridAutoFlow: 'row',
        justifyItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}
