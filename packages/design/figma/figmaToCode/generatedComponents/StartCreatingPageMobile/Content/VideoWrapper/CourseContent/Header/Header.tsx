import React from 'react'
import Box from '@useweb/ui/Box'

import Header0 from './Header/Header'
import Content from './Content/Content'

export default function Header() {
  return (
    <Wrapper>
      <Header0 />
      <Content />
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
        height: '85.13px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '2.5253164768218994px',
      }}
    >
      {children}
    </Box>
  )
}
