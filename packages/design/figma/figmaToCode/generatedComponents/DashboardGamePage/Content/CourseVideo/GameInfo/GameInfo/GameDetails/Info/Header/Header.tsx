import React from 'react'
import Box from '@useweb/ui/Box'

import Tile from './Tile/Tile'

export default function Header() {
  return (
    <Wrapper>
      <Tile />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '110px',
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
