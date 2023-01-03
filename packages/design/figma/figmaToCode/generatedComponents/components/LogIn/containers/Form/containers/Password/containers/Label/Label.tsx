import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Label() {
  return (
    <Wrapper>
      <PasswordText />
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

const PasswordText = () => {
  return <UsewebText text={`Password`} sx={{}} />
}

const MandatoryText = () => {
  return <UsewebText text={`Mandatory`} sx={{}} />
}
