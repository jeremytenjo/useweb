import React from 'react'
import Box from '@useweb/ui/Box'

import Hero from './Hero/Hero'
import Content from './Content/Content'

export default function MainContent() {
  return (
    <Wrapper>
      <Hero />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='MainContent'
      sx={{
        display: 'grid',
        width: '1920px',
        height: '2292.46px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '77px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
