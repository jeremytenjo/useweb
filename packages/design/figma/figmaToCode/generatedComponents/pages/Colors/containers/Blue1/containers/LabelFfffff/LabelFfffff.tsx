import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function LabelFfffff() {
  return (
    <Wrapper>
      <Text />
      <FfffffText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='LabelFfffff' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Text = () => {
  return <UsewebText text={`0`} sx={{}} />
}

const FfffffText = () => {
  return <UsewebText text={`#FFFFFF`} sx={{}} />
}
