import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function LabelEbf6ff() {
  return (
    <Wrapper>
      <HelloText />
      <Hello1Text1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='LabelEbf6ff' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const HelloText = () => {
  return <UsewebText text={`0.5`} sx={{}} />
}

const Hello1Text1 = () => {
  return <UsewebText text={`#EBF6FF`} sx={{}} />
}
