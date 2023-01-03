import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

export default function Frame_42920() {
  return (
    <Wrapper>
      <UsewebButton name='Button'>Choose Plan</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_42920' sx={{}}>
      {children}
    </UsewebBox>
  )
}
