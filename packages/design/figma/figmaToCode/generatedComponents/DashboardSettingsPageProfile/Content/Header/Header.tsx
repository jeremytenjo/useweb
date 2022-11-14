import React from 'react'
import Box from '@useweb/ui/Box'

import GameName from './GameName/GameName'

export default function Header() {
  return (
    <Wrapper>
      <GameName />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '100%',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '28px',
      }}
    >
      {children}
    </Box>
  )
}
