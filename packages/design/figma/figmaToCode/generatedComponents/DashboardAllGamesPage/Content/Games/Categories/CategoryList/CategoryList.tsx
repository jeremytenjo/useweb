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
        width: '243px',
        height: '36px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
