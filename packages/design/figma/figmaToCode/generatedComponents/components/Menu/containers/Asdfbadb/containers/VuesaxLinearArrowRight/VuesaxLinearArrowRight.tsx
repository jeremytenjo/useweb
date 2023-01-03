import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import VuesaxLinearArrowRight0 from './containers/VuesaxLinearArrowRight/VuesaxLinearArrowRight'

export default function VuesaxLinearArrowRight() {
  return (
    <Wrapper>
      <VuesaxLinearArrowRight0 />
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
