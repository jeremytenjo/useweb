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
    <UsewebBox data-id='Frame_168' sx={{}}>
      {children}
    </UsewebBox>
  )
}
