import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

export default function Cta() {
  return (
    <Wrapper>
      <UsewebButton name='Button'>Report</UsewebButton>
      <UsewebButton name='Button1'>Cancel</UsewebButton>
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
