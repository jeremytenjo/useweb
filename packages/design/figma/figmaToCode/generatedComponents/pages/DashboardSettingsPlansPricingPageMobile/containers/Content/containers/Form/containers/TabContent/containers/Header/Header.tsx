import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Header() {
  return (
    <Wrapper>
      <SimplePricingNoHiddeText />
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

const SimplePricingNoHiddeText = () => {
  return (
    <UsewebText
      text={`Simple Pricing. No Hidden Fees. Great courses for your success.`}
      sx={{}}
    />
  )
}
