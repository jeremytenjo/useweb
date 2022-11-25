import React from 'react'
import Box from '@useweb/ui/Box'

import Search from './containers/Search/Search'

export default function Right() {
  return (
    <Wrapper>
      <Search />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Right'
      sx={{
        display: 'grid',
        width: '160px',
        height: '28px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '45px',
      }}
    >
      {children}
    </Box>
  )
}
