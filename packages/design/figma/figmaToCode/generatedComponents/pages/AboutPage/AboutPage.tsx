import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import PublicHeaderSmall from './containers/PublicHeaderSmall/PublicHeaderSmall'
import Frame_239234 from './containers/Frame_239234/Frame_239234'
import Frame_239225 from './containers/Frame_239225/Frame_239225'
import Footer from './containers/Footer/Footer'

export default function AboutPage() {
  return (
    <Wrapper>
      <PublicHeaderSmall />
      <Frame_239234 />
      <Frame_239225 />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='AboutPage' sx={{}}>
      {children}
    </UsewebBox>
  )
}
