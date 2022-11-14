import React from 'react'
import Box from '@useweb/ui/Box'

import Requirement from './Requirement/Requirement'
import Requirement1 from './Requirement/Requirement'
import Requirement2 from './Requirement/Requirement'

export default function List() {
  return (
    <Wrapper>
      <Requirement />
      <Requirement1 />
      <Requirement2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='List'
      sx={{
        display: 'grid',
        width: '379px',
        height: '95px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
