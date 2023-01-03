import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Issue from './containers/Issue/Issue'
import Idea from './containers/Idea/Idea'
import Other from './containers/Other/Other'

export default function Labels() {
  return (
    <Wrapper>
      <Issue />
      <Idea />
      <Other />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Labels' sx={{}}>
      {children}
    </UsewebBox>
  )
}
