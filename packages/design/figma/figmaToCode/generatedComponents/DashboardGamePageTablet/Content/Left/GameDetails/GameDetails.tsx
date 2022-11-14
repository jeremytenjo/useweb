import React from 'react'
import Box from '@useweb/ui/Box'

import GameDetails0 from './GameDetails/GameDetails'
import IntroVideo from './IntroVideo/IntroVideo'
import Header from './Header/Header'

export default function GameDetails() {
  return (
    <Wrapper>
      <GameDetails0 />
      <IntroVideo />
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
        width: '871px',
        height: '645px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
