import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Header() {
  return (
    <Wrapper>
      <YouAreCurrentlyOnTheText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Header' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const YouAreCurrentlyOnTheText = () => {
  return <UsewebText text={`You are currently on the Individual plan`} sx={{}} />
}
