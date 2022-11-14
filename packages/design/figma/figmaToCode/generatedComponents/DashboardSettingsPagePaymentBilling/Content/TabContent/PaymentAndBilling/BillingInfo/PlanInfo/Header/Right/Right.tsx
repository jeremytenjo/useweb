import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'

export default function Right() {
  return (
    <Wrapper>
      <Header />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Right'
      sx={{
        display: 'grid',
        width: '224px',
        height: '29px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
