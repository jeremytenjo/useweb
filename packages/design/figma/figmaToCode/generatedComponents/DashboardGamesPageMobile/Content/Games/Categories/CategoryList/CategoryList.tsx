import React from 'react'
import Box from '@useweb/ui/Box'

import Dropdown from './Dropdown/Dropdown'
import Dropdown1 from './Dropdown/Dropdown'

export default function CategoryList() {
  return (
    <Wrapper>
      <Dropdown />
      <Dropdown1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CategoryList'
      sx={{
        display: 'grid',
        width: '220.96px',
        height: '30.41px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '16.759357452392578px',
      }}
    >
      {children}
    </Box>
  )
}
