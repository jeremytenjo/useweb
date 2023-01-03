import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

export default function Frame_191() {
  return (
    <Wrapper>
      <UsewebButton name='ButtonMain'>Previous</UsewebButton>
      <UsewebButton name='ButtonMain1'>Next</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_191' sx={{}}>
      {children}
    </UsewebBox>
  )
}
