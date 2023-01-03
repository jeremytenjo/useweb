import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import LogIn from '../LogIn/LogIn'

export default function ComponentChildrenComponentInstance() {
  return (
    <Wrapper>
      <LogIn />
      <HelloText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='ComponentChildrenComponentInstance' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const HelloText = () => {
  return <UsewebText text={`Hello`} sx={{}} />
}
