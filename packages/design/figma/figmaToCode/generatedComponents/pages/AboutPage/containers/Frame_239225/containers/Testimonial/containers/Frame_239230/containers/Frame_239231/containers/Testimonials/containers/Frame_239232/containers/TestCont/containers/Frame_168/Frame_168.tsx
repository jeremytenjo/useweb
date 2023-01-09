import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import FeedbackCard from './containers/FeedbackCard/FeedbackCard'

export type Frame_168Props = any

export default function Frame_168() {
  return (
    <Wrapper>
      <FeedbackCard />
      <FeedbackCard />
      <FeedbackCard />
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
