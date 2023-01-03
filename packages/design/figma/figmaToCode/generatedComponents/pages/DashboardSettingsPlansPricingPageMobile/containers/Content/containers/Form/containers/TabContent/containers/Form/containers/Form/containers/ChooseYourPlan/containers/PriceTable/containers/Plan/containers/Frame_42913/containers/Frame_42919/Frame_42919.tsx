import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame_42918 from './containers/Frame_42918/Frame_42918'

export default function Frame_42919() {
  return (
    <Wrapper>
      <Frame_42918 />
      <ForMostBusinessesText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_42919' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const ForMostBusinessesText = () => {
  return (
    <UsewebText
      text={`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris nulla tellus`}
      sx={{}}
    />
  )
}
