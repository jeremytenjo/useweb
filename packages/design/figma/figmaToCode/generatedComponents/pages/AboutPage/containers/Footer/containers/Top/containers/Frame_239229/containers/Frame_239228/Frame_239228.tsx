import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Logo from './containers/Logo/Logo'

export type Frame_239228Props = any

export default function Frame_239228() {
  return (
    <Wrapper>
      <Logo />
      <BuildAModernAndCText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_239228'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '217px',
        height: '90px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const BuildAModernAndCText = () => {
  return (
    <UsewebText
      text={`Dont be a player, be a creator`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        lineHeight: '28px',
        textAlign: 'left',
      }}
    />
  )
}
