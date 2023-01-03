import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import IconLabel from './containers/IconLabel/IconLabel'
import VuesaxLinearArrowDown from './containers/VuesaxLinearArrowDown/VuesaxLinearArrowDown'

export default function Efefe() {
  return (
    <Wrapper>
      <IconLabel />
      <VuesaxLinearArrowDown />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Efefe' sx={{}}>
      {children}
    </UsewebBox>
  )
}
