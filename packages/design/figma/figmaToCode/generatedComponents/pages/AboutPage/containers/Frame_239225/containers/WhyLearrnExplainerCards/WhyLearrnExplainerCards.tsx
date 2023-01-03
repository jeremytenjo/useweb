import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame_2061 from './containers/Frame_2061/Frame_2061'

export default function WhyLearrnExplainerCards() {
  return (
    <Wrapper>
      <WhatTheySayAboutText />
      <Frame_2061 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='WhyLearrnExplainerCards' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const WhatTheySayAboutText = () => {
  return <UsewebText text={`Why learn with our courses?`} sx={{}} />
}
