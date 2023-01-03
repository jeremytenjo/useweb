import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Plan from './containers/Plan/Plan'
import Plan1 from './containers/Plan/Plan'
import Plan2 from './containers/Plan/Plan'

export default function PriceTable() {
  return (
    <Wrapper>
      <Plan />
      <Plan1 />
      <Plan2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='PriceTable' sx={{}}>
      {children}
    </UsewebBox>
  )
}
