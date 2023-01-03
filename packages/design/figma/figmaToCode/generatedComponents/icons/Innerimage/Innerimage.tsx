import React from 'react'
import UsewebBox from '@useweb/ui/Box'

export default function Innerimage() {
  return <Wrapper>innerimage</Wrapper>
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Innerimage' sx={{}}>
      {children}
    </UsewebBox>
  )
}
