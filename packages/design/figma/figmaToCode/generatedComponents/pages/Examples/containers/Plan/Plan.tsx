import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Header from './containers/Header/Header'
import Cta from './containers/Cta/Cta'
import Included from './containers/Included/Included'

export default function Plan() {
  return (
    <Wrapper>
      <Header />
      <Cta />
      <Line_253 />
      <Included />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Plan' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Line_253 = () => {
  return <UsewebBox data-id='Line_253' sx={{}}></UsewebBox>
}
