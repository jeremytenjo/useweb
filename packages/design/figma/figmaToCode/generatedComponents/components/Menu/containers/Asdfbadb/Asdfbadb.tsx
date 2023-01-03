import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import IconLabel from './containers/IconLabel/IconLabel'
import VuesaxLinearArrowRight from './containers/VuesaxLinearArrowRight/VuesaxLinearArrowRight'

export default function Asdfbadb() {
  return (
    <Wrapper>
      <IconLabel />
      <VuesaxLinearArrowRight />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Asdfbadb' sx={{}}>
      {children}
    </UsewebBox>
  )
}
