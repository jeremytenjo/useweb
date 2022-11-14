import React from 'react'
import Box from '@useweb/ui/Box'

import Pricing from './Pricing/Pricing'
import Content from './Content/Content'

export default function StudentGames() {
  return (
    <Wrapper>
      <Pricing />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StudentGames'
      sx={{
        display: 'grid',
        width: '1911px',
        height: '874px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
