import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import ArrowRight from './containers/ArrowRight/ArrowRight'

export default function VuesaxLinearArrowRight() {
  return (
    <Wrapper>
      <ArrowRight />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='VuesaxLinearArrowRight' sx={{}}>
      {children}
    </UsewebBox>
  )
}
