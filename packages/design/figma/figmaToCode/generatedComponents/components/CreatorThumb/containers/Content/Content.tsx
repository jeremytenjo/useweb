import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import CreatorStats from './containers/CreatorStats/CreatorStats'
import CtAs from './containers/CtAs/CtAs'

export default function Content() {
  return (
    <Wrapper>
      <CreatorStats />
      <CtAs />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Content' sx={{}}>
      {children}
    </UsewebBox>
  )
}
