import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame_2061 from './containers/Frame_2061/Frame_2061'

export type WhyLearrnExplainerCardsProps = any

export default function WhyLearrnExplainerCards() {
  return (
    <Wrapper>
      <WhatTheySayAboutText />
      <Frame_2061 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='WhyLearrnExplainerCards'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1441.78px',
        height: '730.04px',
        color: 'rgba(245, 245, 245, 1)',
        backgroundColor: 'rgba(245, 245, 245, 1)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        justifyItems: 'center',
        paddingLeft: '120px',
        paddingRight: '120px',
        paddingTop: '81px',
        paddingBottom: '81px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const WhatTheySayAboutText = () => {
  return (
    <UsewebText
      text={`Why learn with our courses?`}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 38,
        lineHeight: '64px',
        textAlign: 'center',
      }}
    />
  )
}
