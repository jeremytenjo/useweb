import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function LabelD7edff() {
  return (
    <Wrapper>
      <Text />
      <D7EdffText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='LabelD7edff' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Text = () => {
  return <UsewebText text={`1`} sx={{}} />
}

const D7EdffText = () => {
  return <UsewebText text={`#D7EDFF`} sx={{}} />
}
