import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import LabelC2e5ff from './containers/LabelC2e5ff/LabelC2e5ff'

export default function Blue4() {
  return (
    <Wrapper>
      <LabelC2e5ff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Blue4' sx={{}}>
      {children}
    </UsewebBox>
  )
}
