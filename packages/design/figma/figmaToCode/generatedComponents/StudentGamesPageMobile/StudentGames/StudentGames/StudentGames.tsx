import React from 'react'
import Box from '@useweb/ui/Box'

import Row from './Row/Row'
import Row1 from './Row/Row'
import Row2 from './Row/Row'
import Row3 from './Row/Row'

export default function StudentGames() {
  return (
    <Wrapper>
      <Row />
      <Row1 />
      <Row2 />
      <Row3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StudentGames'
      sx={{
        display: 'grid',
        width: '320px',
        height: '1293.69px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10.563705444335938px',
      }}
    >
      {children}
    </Box>
  )
}
