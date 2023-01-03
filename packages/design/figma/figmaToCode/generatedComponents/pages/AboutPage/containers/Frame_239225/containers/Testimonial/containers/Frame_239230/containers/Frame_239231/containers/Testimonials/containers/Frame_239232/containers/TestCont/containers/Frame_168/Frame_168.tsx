import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import FeedbackCard from './containers/FeedbackCard/FeedbackCard'
import FeedbackCard1 from './containers/FeedbackCard/FeedbackCard'
import FeedbackCard2 from './containers/FeedbackCard/FeedbackCard'

export default function Frame_168() {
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
    <UsewebBox
      data-id='Frame_168'
      sx={{
        display: 'grid',
        width: '1323px',
        height: '288px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '24.806251525878906px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
