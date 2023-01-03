import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

export default function Cta() {
  return (
    <Wrapper>
      <UsewebButton name='Button'>Cancel Plan</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Cta' sx={{}}>
      {children}
    </UsewebBox>
  )
}
