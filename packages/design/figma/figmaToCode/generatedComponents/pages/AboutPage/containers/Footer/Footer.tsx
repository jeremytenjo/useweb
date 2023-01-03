import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Top from './containers/Top/Top'
import BrickBackground from './containers/BrickBackground/BrickBackground'

export default function Footer() {
  return (
    <Wrapper>
      <Top />
      <SplitBrickAcademyAllText />
      <BrickBackground />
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

const SplitBrickAcademyAllText = () => {
  return <UsewebText text={`@ 2022 SplitBrick Academy . All rights reserved.`} sx={{}} />
}
