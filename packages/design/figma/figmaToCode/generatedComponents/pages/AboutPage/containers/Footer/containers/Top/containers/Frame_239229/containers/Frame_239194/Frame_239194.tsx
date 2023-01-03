import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Ctas from './containers/Ctas/Ctas'

export default function Frame_239194() {
  return (
    <Wrapper>
      <Ctas />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_239194' sx={{}}>
      {children}
    </UsewebBox>
  )
}
