import React from 'react'
import Box from '@useweb/ui/Box'

import Title from './Title/Title'

export default function Content() {
  return (
    <Wrapper>
      <Title />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '302px',
        height: '97px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25px',
      }}
    >
      {children}
    </Box>
  )
}
