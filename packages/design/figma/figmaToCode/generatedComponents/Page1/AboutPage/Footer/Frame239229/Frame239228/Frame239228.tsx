import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Logo from './Logo/Logo'

export default function Frame239228() {
  return (
    <Wrapper>
      <Logo />
      <BuildAModernAndCText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239228'
      sx={{
        display: 'grid',
        width: '217px',
        height: '90px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14px',
      }}
    >
      {children}
    </Box>
  )
}

const BuildAModernAndCText = () => {
  return (
    <UsewebText
      text={'Dont be a player, be a creator'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '28px',
      }}
    />
  )
}
