import React from 'react'
import Box from '@useweb/ui/Box'

import NavLinks from './NavLinks/NavLinks'

export default function Content() {
  return (
    <Wrapper>
      <NavLinks />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '333px',
        height: '308px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
