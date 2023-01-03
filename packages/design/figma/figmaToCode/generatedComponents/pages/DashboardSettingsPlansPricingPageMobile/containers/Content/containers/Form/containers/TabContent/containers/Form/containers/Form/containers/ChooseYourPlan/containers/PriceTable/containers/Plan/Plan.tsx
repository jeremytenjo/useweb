import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_42913 from './containers/Frame_42913/Frame_42913'
import Frame_42920 from './containers/Frame_42920/Frame_42920'
import Frame_42921 from './containers/Frame_42921/Frame_42921'

export default function Plan() {
  return (
    <Wrapper>
      <Frame_42913 />
      <Frame_42920 />
      <Line_253 />
      <Frame_42921 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Plan' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Line_253 = () => {
  return <UsewebBox data-id='Line_253' sx={{}}></UsewebBox>
}
