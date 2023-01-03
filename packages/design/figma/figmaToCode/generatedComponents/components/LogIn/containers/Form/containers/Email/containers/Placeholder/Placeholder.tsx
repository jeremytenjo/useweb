import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import CheckIcon from '../../../../../../../../icons/Check/Check'

export default function Placeholder() {
  return (
    <Wrapper>
      <HolaSoytianTechText />
      <CheckIcon sx={{}} viewBox='0 0 13.33331298828125 13.333251953125' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Placeholder' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const HolaSoytianTechText = () => {
  return <UsewebText text={`hola@soytian.tech`} sx={{}} />
}
