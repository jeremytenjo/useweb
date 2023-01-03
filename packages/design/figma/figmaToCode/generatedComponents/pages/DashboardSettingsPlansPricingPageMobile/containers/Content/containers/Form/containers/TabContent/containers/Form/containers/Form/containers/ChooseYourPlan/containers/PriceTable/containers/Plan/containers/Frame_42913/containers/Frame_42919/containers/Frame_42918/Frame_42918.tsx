import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame_42918() {
  return (
    <Wrapper>
      <_000Text />
      <Line_3763 />
      <IntroText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_42918' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const _000Text = () => {
  return <UsewebText text={`$5,000`} sx={{}} />
}

const Line_3763 = () => {
  return <UsewebBox data-id='Line_3763' sx={{}}></UsewebBox>
}
const IntroText = () => {
  return <UsewebText text={`Month`} sx={{}} />
}
