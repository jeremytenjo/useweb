import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Testimonials from './containers/Testimonials/Testimonials'

export default function Frame_239231() {
  return (
    <Wrapper>
      <Testimonials />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_239231' sx={{}}>
      {children}
    </UsewebBox>
  )
}
