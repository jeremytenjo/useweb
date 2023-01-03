import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import VuesaxLinearGift0 from './containers/VuesaxLinearGift/VuesaxLinearGift'

export default function VuesaxLinearGift() {
  return (
    <Wrapper>
      <VuesaxLinearGift0 />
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
