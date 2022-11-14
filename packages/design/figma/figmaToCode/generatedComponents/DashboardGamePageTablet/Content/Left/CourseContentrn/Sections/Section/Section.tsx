import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'

export default function Section() {
  return (
    <Wrapper>
      <Header />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Section'
      sx={{
        display: 'grid',
        width: '100%',
        height: '65px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
