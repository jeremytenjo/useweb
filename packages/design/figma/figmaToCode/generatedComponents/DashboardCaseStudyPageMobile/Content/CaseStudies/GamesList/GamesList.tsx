import React from 'react'
import Box from '@useweb/ui/Box'

import Row from './Row/Row'
import Row1 from './Row/Row'
import Row2 from './Row/Row'

export default function GamesList() {
  return (
    <Wrapper>
      <Row />
      <Row1 />
      <Row2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GamesList'
      sx={{
        display: 'grid',
        width: '621.18px',
        height: '828.23px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '18.823528289794922px',
      }}
    >
      {children}
    </Box>
  )
}
