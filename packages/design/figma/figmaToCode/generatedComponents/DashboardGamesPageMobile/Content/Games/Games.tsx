import React from 'react'
import Box from '@useweb/ui/Box'

import Tile from './Tile/Tile'
import Categories from './Categories/Categories'
import GamesList from './GamesList/GamesList'

export default function Games() {
  return (
    <Wrapper>
      <Tile />
      <Categories />
      <GamesList />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Games'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1567.97px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
