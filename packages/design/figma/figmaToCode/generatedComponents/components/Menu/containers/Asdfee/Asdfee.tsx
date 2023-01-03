import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import IconLabel from './containers/IconLabel/IconLabel'
import VuesaxLinearArrowRight from './containers/VuesaxLinearArrowRight/VuesaxLinearArrowRight'

export default function Asdfee() {
  return (
    <Wrapper>
      <IconLabel />
      <VuesaxLinearArrowRight />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Asdfee' sx={{}}>
      {children}
    </UsewebBox>
  )
}
