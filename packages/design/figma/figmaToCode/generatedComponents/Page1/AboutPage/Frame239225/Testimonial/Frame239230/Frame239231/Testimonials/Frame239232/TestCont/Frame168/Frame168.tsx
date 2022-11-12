import React from 'react'
import Box from '@useweb/ui/Box'

import FeedbackCard from './FeedbackCard/FeedbackCard'
import FeedbackCard1 from './FeedbackCard/FeedbackCard'
import FeedbackCard2 from './FeedbackCard/FeedbackCard'

export default function Frame168() {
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
      data-id='Frame168'
      sx={{
        display: 'grid',
        width: '1323px',
        height: '288px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '24.806251525878906px',
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
