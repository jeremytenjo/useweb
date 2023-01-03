import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Footer() {
  return (
    <Wrapper>
      <WidgetByFirstClassFeText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Footer' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const WidgetByFirstClassFeText = () => {
  return <UsewebText text={`Widget by First Class Feedback`} sx={{}} />
}
