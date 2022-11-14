import React from 'react'
import Box from '@useweb/ui/Box'

import Hero from './Hero/Hero'

export default function Content() {
  return (
    <Wrapper>
      <Hero />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '360px',
        height: '561px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
