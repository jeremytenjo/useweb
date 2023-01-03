import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Center from './containers/Center/Center'

export default function Issue() {
  return (
    <Wrapper>
      <Center />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Issue' sx={{}}>
      {children}
    </UsewebBox>
  )
}
