import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Content from './Content/Content'

export default function TabContent() {
  return (
    <Wrapper>
      <Header />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TabContent'
      sx={{
        display: 'grid',
        width: '100%',
        height: '240.24px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        paddingBottom: '17.238162994384766px',
      }}
    >
      {children}
    </Box>
  )
}
