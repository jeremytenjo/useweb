import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame_42919 from './containers/Frame_42919/Frame_42919'

export default function Frame_42913() {
  return (
    <Wrapper>
      <SchoolPlanText />
      <Frame_42919 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_42913' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const SchoolPlanText = () => {
  return <UsewebText text={`school plan`} sx={{}} />
}
