import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Center from './containers/Center/Center'

export default function Idea() {
  return (
    <Wrapper>
      <Center />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Idea' sx={{}}>
      {children}
    </UsewebBox>
  )
}
