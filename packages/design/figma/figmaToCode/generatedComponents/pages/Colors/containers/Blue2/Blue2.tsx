import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import LabelEbf6ff from './containers/LabelEbf6ff/LabelEbf6ff'

export default function Blue2() {
  return (
    <Wrapper>
      <LabelEbf6ff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Blue2' sx={{}}>
      {children}
    </UsewebBox>
  )
}
