import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebButton from '@useweb/ui/Button'

export default function Ctas() {
  return (
    <Wrapper>
      <DocsText />
      <UsewebButton name='Button'>Start Creating </UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Ctas' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const DocsText = () => {
  return <UsewebText text={`Login`} sx={{}} />
}
