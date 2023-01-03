import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function NameCompany() {
  return (
    <Wrapper>
      <EstherHillsText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='NameCompany' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const EstherHillsText = () => {
  return <UsewebText text={`Emma Willa`} sx={{}} />
}
