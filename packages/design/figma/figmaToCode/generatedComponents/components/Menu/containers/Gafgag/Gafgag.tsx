import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import IconLabel from './containers/IconLabel/IconLabel'

export default function Gafgag() {
  return (
    <Wrapper>
      <IconLabel />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Gafgag' sx={{}}>
      {children}
    </UsewebBox>
  )
}
