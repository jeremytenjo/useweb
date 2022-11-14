import React from 'react'
import Box from '@useweb/ui/Box'

import Content from './Content/Content'
import ContentList from './ContentList/ContentList'

export default function Testimonials() {
  return (
    <Wrapper>
      <Content />
      <ContentList />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Testimonials'
      sx={{
        display: 'grid',
        width: '360px',
        height: '486px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '50px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingTop: '50px',
        paddingBottom: '50px',
      }}
    >
      {children}
    </Box>
  )
}
