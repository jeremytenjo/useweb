import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import CloseButtonIcon from '../../../../../../icons/CloseButton/CloseButton'

export type HeaderProps = any

export default function Header() {
  return (
    <Wrapper>
      <WhatSOnYourMindText />
      <CloseButtonIcon
        sx={{
          width: '11px',
          height: '11px',
          position: 'absolute',
          left: '264px',
          top: '22px',
          color: 'rgba(160, 174, 192, 1)',
        }}
        viewBox='0 0 11 11'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Header'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '56px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '26px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '7px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '7px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const WhatSOnYourMindText = () => {
  return (
    <UsewebText
      text={`What's on your mind?`}
      sx={{
        color: 'rgba(26, 32, 44, 1)',
        fontWeight: 700,
        fontSize: 20,
        lineHeight: '20px',
        textAlign: 'center',
      }}
    />
  )
}
