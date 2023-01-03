import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Gift from './containers/Gift/Gift'

export default function VuesaxLinearGift() {
  return (
    <Wrapper>
      <Gift />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='VuesaxLinearGift' sx={{}}>
      {children}
    </UsewebBox>
  )
}
