import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_239229 from './containers/Frame_239229/Frame_239229'
import Links from './containers/Links/Links'

export default function Top() {
  return (
    <Wrapper>
      <Frame_239229 />
      <Links />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Top' sx={{}}>
      {children}
    </UsewebBox>
  )
}
