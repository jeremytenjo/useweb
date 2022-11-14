import React from 'react'
import Box from '@useweb/ui/Box'

import Tile from './Tile/Tile'

export default function GameName() {
  return (
    <Wrapper>
      <Tile />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GameName'
      sx={{
        display: 'grid',
        width: '141px',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
      }}
    >
      {children}
    </Box>
  )
}
