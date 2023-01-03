import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Label() {
  return (
    <Wrapper>
      <EmailText />
      <MandatoryText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Label' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const EmailText = () => {
  return <UsewebText text={`Email`} sx={{}} />
}

const MandatoryText = () => {
  return <UsewebText text={`Mandatory`} sx={{}} />
}
