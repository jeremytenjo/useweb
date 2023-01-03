import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Menu from '../../components/Menu/Menu'

export default function HomePage() {
  return (
    <Wrapper>
      <Menu />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='HomePage' sx={{}}>
      {children}
    </UsewebBox>
  )
}
