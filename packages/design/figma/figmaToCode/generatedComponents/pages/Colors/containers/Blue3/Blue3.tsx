import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import LabelD7edff from './containers/LabelD7edff/LabelD7edff'

export default function Blue3() {
  return (
    <Wrapper>
      <LabelD7edff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Blue3' sx={{}}>
      {children}
    </UsewebBox>
  )
}
