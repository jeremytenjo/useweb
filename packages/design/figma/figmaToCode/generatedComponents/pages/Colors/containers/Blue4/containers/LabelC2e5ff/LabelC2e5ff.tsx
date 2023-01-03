import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function LabelC2e5ff() {
  return (
    <Wrapper>
      <Text />
      <C2E5FfText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='LabelC2e5ff' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Text = () => {
  return <UsewebText text={`1.5`} sx={{}} />
}

const C2E5FfText = () => {
  return <UsewebText text={`#C2E5FF`} sx={{}} />
}
