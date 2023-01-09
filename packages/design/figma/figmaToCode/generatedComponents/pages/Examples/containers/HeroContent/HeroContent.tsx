import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Info from './containers/Info/Info'
import IntroVideo from './containers/IntroVideo/IntroVideo'

export type HeroContentProps = any

export default function HeroContent() {
  return (
    <Wrapper>
      <Info />
      <IntroVideo />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='HeroContent'
      sx={{
        display: 'grid',
        width: '1440px',
        height: '444.5px',
        color: 'rgba(0, 17, 77, 1)',
        backgroundColor: 'rgba(0, 17, 77, 1)',
        borderRadius: '17px',
        gridAutoFlow: 'column',
        gridGap: '105px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '117px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '117px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
