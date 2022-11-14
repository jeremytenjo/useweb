import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239205 from './Frame239205/Frame239205'

export default function Form() {
  return (
    <Wrapper>
      <Frame239205 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Form'
      sx={{
        display: 'grid',
        width: '309px',
        height: '321px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '12.642218589782715px',
      }}
    >
      {children}
    </Box>
  )
}
