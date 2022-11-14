import React from 'react'
import Box from '@useweb/ui/Box'

import FeedbackCard from './FeedbackCard/FeedbackCard'
import FeedbackCard1 from './FeedbackCard/FeedbackCard'
import FeedbackCard2 from './FeedbackCard/FeedbackCard'

export default function TestimonialsList() {
  return (
    <Wrapper>
      <FeedbackCard />
      <FeedbackCard1 />
      <FeedbackCard2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TestimonialsList'
      sx={{
        display: 'grid',
        width: '328px',
        height: '921.63px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '38px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}
