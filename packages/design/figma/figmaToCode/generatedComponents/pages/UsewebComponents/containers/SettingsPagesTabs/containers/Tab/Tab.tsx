import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Tab() {
  return (
    <Wrapper>
      <Tab0Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Tab' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Tab0Text = () => {
  return <UsewebText text={`Account`} sx={{}} />
}
