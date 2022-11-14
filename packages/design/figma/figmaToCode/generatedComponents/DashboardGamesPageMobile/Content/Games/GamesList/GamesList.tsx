import React from 'react'
import Box from '@useweb/ui/Box'

import Row from './Row/Row'
import Row1 from './Row/Row'
import Row2 from './Row/Row'
import Row3 from './Row/Row'
import Row4 from './Row/Row'

export default function GamesList() {
  return (
    <Wrapper>
      <Row />
      <Row1 />
      <Row2 />
      <Row3 />
      <Row4 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GamesList'
      sx={{
        display: 'grid',
        width: '320px',
        height: '1448.56px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '12.140393257141113px',
      }}
    >
      {children}
    </Box>
  )
}
