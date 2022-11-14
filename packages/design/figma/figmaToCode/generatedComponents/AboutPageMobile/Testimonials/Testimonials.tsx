import React from 'react'
import Box from '@useweb/ui/Box'

import Content from './Content/Content'
import TestimonialsList from './TestimonialsList/TestimonialsList'

export default function Testimonials() {
  return (
    <Wrapper>
      <Content />
      <TestimonialsList />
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
        height: '1207.63px',
        color: 'rgba(245, 245, 245, 1)',
        backgroundColor: 'rgba(245, 245, 245, 1)',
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
