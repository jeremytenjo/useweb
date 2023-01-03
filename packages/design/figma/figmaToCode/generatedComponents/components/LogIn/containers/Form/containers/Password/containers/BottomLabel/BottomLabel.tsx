import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function BottomLabel() {
  return (
    <Wrapper>
      <ForgotYourPasswordText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='BottomLabel' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const ForgotYourPasswordText = () => {
  return <UsewebText text={`Forgot your password`} sx={{}} />
}
