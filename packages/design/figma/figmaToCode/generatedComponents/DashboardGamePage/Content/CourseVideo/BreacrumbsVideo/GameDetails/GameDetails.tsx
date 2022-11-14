import React from 'react'
import Box from '@useweb/ui/Box'

import Video from './Video/Video'
import Header from './Header/Header'

export default function GameDetails() {
  return (
    <Wrapper>
      <Video />
      <Header />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GameDetails'
      sx={{
        display: 'grid',
        width: '895px',
        height: '640px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
