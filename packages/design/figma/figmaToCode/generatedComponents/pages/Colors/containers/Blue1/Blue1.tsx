import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import LabelFfffff from './containers/LabelFfffff/LabelFfffff'

export default function Blue1() {
  return (
    <Wrapper>
      <LabelFfffff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Blue1' sx={{}}>
      {children}
    </UsewebBox>
  )
}
