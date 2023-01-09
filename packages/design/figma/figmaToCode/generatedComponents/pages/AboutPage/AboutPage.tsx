import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import PublicHeaderSmall from './containers/PublicHeaderSmall/PublicHeaderSmall'
import Frame_239234 from './containers/Frame_239234/Frame_239234'
import Frame_239225 from './containers/Frame_239225/Frame_239225'
import Footer from './containers/Footer/Footer'

export type AboutPageProps = any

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
    <UsewebBox
      data-id='AboutPage'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1918.67px',
        height: '3552.66px',
        color: 'rgba(248, 249, 250, 1)',
        backgroundColor: 'rgba(248, 249, 250, 1)',
        gridAutoFlow: 'row',
        gridGap: '191px',
        justifyContent: 'center',
        justifyItems: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
