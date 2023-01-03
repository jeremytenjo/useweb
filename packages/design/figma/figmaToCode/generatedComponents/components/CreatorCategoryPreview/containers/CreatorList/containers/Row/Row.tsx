import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import CreatorThumb from '../../../../../CreatorThumb/CreatorThumb'

export default function Row() {
  return (
    <Wrapper>
      <CreatorThumb />
      <CreatorThumb />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Row' sx={{}}>
      {children}
    </UsewebBox>
  )
}
