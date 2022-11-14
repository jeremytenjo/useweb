import React from 'react'
import Box from '@useweb/ui/Box'

import Columns from './Columns/Columns'
import Columns1 from './Columns/Columns'
import Columns2 from './Columns/Columns'

export default function Header() {
  return (
    <Wrapper>
      <Columns />
      <Columns1 />
      <Columns2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '100%',
        height: '175px',
        color: 'rgba(0, 60, 115, 1)',
        backgroundColor: 'rgba(0, 60, 115, 1)',
        gridAutoFlow: 'row',
        gridGap: '25px',
        paddingLeft: '25px',
        paddingRight: '25px',
        paddingTop: '25px',
        paddingBottom: '25px',
      }}
    >
      {children}
    </Box>
  )
}
