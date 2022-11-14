import React from 'react'
import Box from '@useweb/ui/Box'

import Row from './Row/Row'
import Row1 from './Row/Row'
import Row2 from './Row/Row'
import Row3 from './Row/Row'

export default function OtherAmazonCaseStdi() {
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
      data-id='OtherAmazonCaseStdi'
      sx={{
        display: 'grid',
        width: '1310px',
        height: '1150px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
