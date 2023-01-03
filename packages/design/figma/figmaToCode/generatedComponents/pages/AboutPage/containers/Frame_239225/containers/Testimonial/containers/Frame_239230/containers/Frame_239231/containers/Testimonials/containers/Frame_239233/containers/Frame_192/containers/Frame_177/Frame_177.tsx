import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame_177() {
  return (
    <Wrapper>
      <OurCustomerFeedbackText />
      <DonTTakeOurWordForItText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_177' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const OurCustomerFeedbackText = () => {
  return <UsewebText text={`Our Customer Feedback`} sx={{}} />
}

const DonTTakeOurWordForItText = () => {
  return <UsewebText text={`Dont take our word for it. Trust our customers`} sx={{}} />
}
