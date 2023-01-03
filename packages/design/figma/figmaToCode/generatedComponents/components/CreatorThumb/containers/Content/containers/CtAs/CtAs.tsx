import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

export default function CtAs() {
  return (
    <Wrapper>
      <UsewebButton name='MakeOfferButton'>Make offer</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='CtAs' sx={{}}>
      {children}
    </UsewebBox>
  )
}
