import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Info from './containers/Info/Info'

export default function Header() {
  return (
    <Wrapper>
      <IndividualPlanText />
      <Info />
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

const IndividualPlanText = () => {
  return <UsewebText text={`Individual plan`} sx={{}} />
}
