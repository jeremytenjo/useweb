import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import VuesaxLinearArrowDown0 from './containers/VuesaxLinearArrowDown/VuesaxLinearArrowDown'

export default function VuesaxLinearArrowDown() {
  return (
    <Wrapper>
      <VuesaxLinearArrowDown0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='VuesaxLinearArrowDown' sx={{}}>
      {children}
    </UsewebBox>
  )
}
