import React from 'react'
import Box from '@useweb/ui/Box'

import GameName from './GameName/GameName'
import InfoBits from './InfoBits/InfoBits'

export default function Info() {
  return (
    <Wrapper>
      <GameName />
      <InfoBits />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Info'
      sx={{
        display: 'grid',
        width: '100%',
        height: '210px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
