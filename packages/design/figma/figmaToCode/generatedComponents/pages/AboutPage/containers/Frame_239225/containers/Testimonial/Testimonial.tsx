import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_239230 from './containers/Frame_239230/Frame_239230'

export default function Testimonial() {
  return (
    <Wrapper>
      <Frame_239230 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Testimonial' sx={{}}>
      {children}
    </UsewebBox>
  )
}
